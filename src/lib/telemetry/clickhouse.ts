import https from 'https';
import os from 'os';

import axios, {AxiosError} from 'axios';

import {Dict, TelemetryClickhouseTableDescription, TelemetryData} from '../../types';
import type {AppContext} from '../context';
import {
    DEFAULT_BACKLOG_SIZE,
    DEFAULT_BATCH_SIZE,
    DEFAULT_TICK_INTERVAL,
    prepareBatchedQueue,
} from '../utils/batch';

function escape(input = '') {
    return input.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

const DEFAULT_TABLE_NAME = 'apiRequests';

class InvalidColumnDescriptorError extends Error {}

const DEFAULT_TABLES: Record<string, TelemetryClickhouseTableDescription> = {
    [DEFAULT_TABLE_NAME]: {
        service: 'string',
        action: 'string',
        responseStatus: 'number',
        requestId: 'string',
        requestTime: 'number',
        requestMethod: 'string',
        requestUrl: 'string',
        timestamp: 'timestamp',
        host: 'string',
        responseSize: 'number',
        traceId: 'string',
        userId: 'string',
    },
};

export function prepareClickhouseClient(ctx: Pick<AppContext, 'config' | 'log' | 'logError'>) {
    const config = ctx.config;

    const credentials = config.appTelemetryChAuth && config.appTelemetryChAuth.split(':');
    const user = credentials && credentials[0];
    const password = credentials && credentials[1];

    const port = config.appTelemetryChPort || 8443;

    const isActive = config.appTelemetryChHost && user && password && config.appTelemetryChDatabase;

    if (!isActive) {
        return () => {};
    }

    const dbName = config.appTelemetryChDatabase;
    const tables = Object.assign({}, DEFAULT_TABLES, config.appTelemetryChTables);

    const tickInterval = config.appTelemetryChSendInterval || DEFAULT_TICK_INTERVAL;
    const batchSize = config.appTelemetryChBatchSize || DEFAULT_BATCH_SIZE;
    const backlogSize = config.appTelemetryChBacklogSize || DEFAULT_BACKLOG_SIZE;

    const httpsAgent = new https.Agent({keepAlive: true});
    const axiosInstance = axios.create({httpsAgent});

    function prepareTable(tableName: string, table: TelemetryClickhouseTableDescription) {
        if (table === null || table === undefined) {
            throw new Error(
                `NodeKit Telemetry: missing description for ClickHouse table '${tableName}'`,
            );
        }

        const columns = Object.entries(table).map(([name, descriptor]) => {
            const type = typeof descriptor === 'string' ? descriptor : descriptor?.type;
            const nullable = typeof descriptor === 'object' ? descriptor?.nullable : undefined;
            if (
                (type !== 'number' && type !== 'timestamp' && type !== 'string') ||
                (nullable !== undefined && typeof nullable !== 'boolean')
            ) {
                throw new InvalidColumnDescriptorError(
                    `NodeKit Telemetry: invalid column descriptor for '${tableName}.${name}'`,
                );
            }
            return {name, type, nullable};
        });

        function prepareInsertValues(data: TelemetryData) {
            const values = columns
                .map(({name: columnName, type, nullable}) => {
                    const value = Object.hasOwn(data, columnName) ? data[columnName] : undefined;

                    if (nullable && (value === null || value === undefined)) {
                        return 'NULL';
                    }

                    if (type === 'string') {
                        return value ? `'${escape(String(value))}'` : "''";
                    }

                    const number = parseFloat(String(value));
                    if (nullable && !Number.isFinite(number)) {
                        return 'NULL';
                    }
                    if (Number.isNaN(number)) {
                        return '0';
                    }
                    return String(type === 'timestamp' ? Math.floor(number / 1000) : number);
                })
                .join(',');

            return `(${values})`;
        }

        const tableColumns = columns.map(({name}) => name).join(',');

        return function sendBatchToClickhouse(batch: TelemetryData[]) {
            const insertValues = batch.map(prepareInsertValues).join(',');

            const query = `INSERT INTO ${dbName}.${tableName} (${tableColumns}) Values ${insertValues}`;

            if (process.env.APP_DEBUG_TELEMETRY_CH) {
                ctx.log('[debug] NodeKit Telemetry: query prepared', {query});
            }

            return axiosInstance.post(`https://${config.appTelemetryChHost}:${port}`, query, {
                params: {
                    query: '',
                    user,
                    password,
                },
            });
        };
    }

    const queues = new Map<string, ReturnType<typeof prepareBatchedQueue>>();
    for (const [tableName, table] of Object.entries(tables)) {
        let send;
        try {
            send = prepareTable(tableName, table);
        } catch (error) {
            if (!(error instanceof InvalidColumnDescriptorError)) {
                throw error;
            }
            ctx.logError(`NodeKit Telemetry: disabling ClickHouse table '${tableName}'`, error);
            continue;
        }
        queues.set(
            tableName,
            prepareBatchedQueue({
                fn: send,
                logError: (message: string, error?: AxiosError, extra?: Dict) => {
                    if (error?.config?.params?.password) {
                        error.config.params.password = '[REDACTED]';
                    }
                    ctx.logError(message, error, extra);
                },
                tickInterval,
                backlogSize,
                batchSize,
            }),
        );
    }

    function sendStats(inputData: object): void;
    function sendStats(inputTableName: string, inputData: object): void;
    function sendStats(inputTableName: string | object, inputData?: object): void {
        let tableName: string;
        let data: object;
        if (inputData) {
            tableName = inputTableName as string;
            data = inputData;
        } else {
            tableName = DEFAULT_TABLE_NAME;
            data = inputTableName as object;
        }

        const dataToPush = Object.keys(DEFAULT_TABLES).includes(tableName)
            ? {
                  host: os.hostname(),
                  timestamp: Date.now(),
                  ...data,
              }
            : data;

        if (config.appTelemetryChMirrorToLogs) {
            ctx.log('nodekit-telemetry-stats', {tableName, data: dataToPush});
        }

        if (Object.hasOwn(tables, tableName)) {
            queues.get(tableName)?.push(dataToPush);
        } else {
            ctx.logError(`NodeKit Telemetry: unknown table '${tableName}'`);
        }
    }

    return sendStats;
}
