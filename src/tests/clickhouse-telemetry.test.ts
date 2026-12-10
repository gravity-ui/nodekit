import axios from 'axios';

import {prepareClickhouseClient} from '../lib/telemetry/clickhouse';

test('preserves zero and sends SQL NULL for unavailable numeric telemetry', () => {
    jest.useFakeTimers();
    const instance = axios.create();
    const post = jest.spyOn(instance, 'post').mockResolvedValue({});
    jest.spyOn(axios, 'create').mockReturnValue(instance);
    const listeners = jest.spyOn(process, 'on');

    try {
        const send = prepareClickhouseClient({
            config: {
                appTelemetryChAuth: 'user:password',
                appTelemetryChHost: 'localhost',
                appTelemetryChDatabase: 'telemetry',
                appTelemetryChSendInterval: 100,
                appTelemetryChTables: {metrics: {count: 'nullableNumber'}},
            },
            log: jest.fn(),
            logError: jest.fn(),
        });
        for (const data of [
            {count: 7},
            {count: 0},
            {},
            {count: null},
            {count: NaN},
            {count: Infinity},
            {count: '7'},
        ]) {
            send('metrics', data);
        }
        jest.advanceTimersByTime(100);
        expect(post.mock.calls[0][1]).toBe(
            'INSERT INTO telemetry.metrics (count) Values (7),(0),(NULL),(NULL),(NULL),(NULL),(NULL)',
        );
    } finally {
        for (const [event, listener] of listeners.mock.calls) {
            if (event === 'SIGTERM') {
                process.removeListener(event, listener);
            }
        }
        jest.restoreAllMocks();
        jest.useRealTimers();
    }
});
