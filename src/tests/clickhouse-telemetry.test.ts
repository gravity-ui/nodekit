import axios from 'axios';

import {NodeKit} from '..';

beforeEach(() => {
    jest.useFakeTimers();
    jest.spyOn(process, 'on');
});

afterEach(() => {
    for (const [event, listener] of jest.mocked(process.on).mock.calls) {
        if (event === 'SIGTERM' || event === 'SIGINT') {
            process.removeListener(event, listener);
        }
    }
    jest.restoreAllMocks();
    jest.useRealTimers();
});

test('preserves zero and sends SQL NULL for unavailable numeric telemetry', () => {
    const instance = axios.create();
    const post = jest.spyOn(instance, 'post').mockResolvedValue({});
    jest.spyOn(axios, 'create').mockReturnValue(instance);

    const {ctx} = new NodeKit({
        config: {
            appTelemetryChAuth: 'user:password',
            appTelemetryChHost: 'localhost',
            appTelemetryChDatabase: 'telemetry',
            appTelemetryChSendInterval: 100,
            appTelemetryChTables: {
                metrics: {count: {type: 'number', nullable: true}},
                events: {
                    time: {type: 'timestamp', nullable: true},
                    constructor: {type: 'string' as const, nullable: true},
                    legacyTime: 'timestamp',
                },
            },
        },
    });
    for (const data of [
        {count: 7},
        {count: 0},
        {},
        {count: null},
        {count: undefined},
        {count: NaN},
        {count: Infinity},
        {count: '7'},
        {count: ''},
        {count: ' '},
    ]) {
        ctx.stats('metrics', data);
    }
    ctx.stats('events', {});
    ctx.stats('events', {time: 0, constructor: ''});
    ctx.stats('events', {time: '2500', constructor: 'ready'});
    ctx.stats({requestTime: undefined});
    jest.advanceTimersByTime(100);
    expect(post).toHaveBeenCalledWith(
        expect.any(String),
        'INSERT INTO telemetry.metrics (count) Values (7),(0),(NULL),(NULL),(NULL),(NULL),(NULL),(7),(NULL),(NULL)',
        expect.any(Object),
    );
    expect(post).toHaveBeenCalledWith(
        expect.any(String),
        "INSERT INTO telemetry.events (time,constructor,legacyTime) Values (NULL,NULL,0),(0,'',0),(2,'ready',0)",
        expect.any(Object),
    );
});

test.each([null, undefined, 'unknown', {type: 'unknown'}, {type: 'number', nullable: 'yes'}])(
    'isolates a table with invalid descriptor %p',
    (descriptor) => {
        const destination = {write: jest.fn()};
        const instance = axios.create();
        const post = jest.spyOn(instance, 'post').mockResolvedValue({});
        jest.spyOn(axios, 'create').mockReturnValue(instance);
        const {ctx} = new NodeKit({
            config: {
                appLoggingDestination: destination,
                appTelemetryChAuth: 'user:password',
                appTelemetryChHost: 'localhost',
                appTelemetryChDatabase: 'telemetry',
                appTelemetryChSendInterval: 100,
                appTelemetryChTables: {
                    // @ts-expect-error JavaScript callers can supply invalid descriptors.
                    broken: {count: descriptor},
                    healthy: {count: 'number'},
                },
            },
        });

        ctx.stats('broken', {count: 1});
        ctx.stats('broken', {count: 2});
        ctx.stats('healthy', {count: 3});
        jest.advanceTimersByTime(100);

        const errors = destination.write.mock.calls
            .map(([line]) => JSON.parse(line))
            .filter((log) => log.level === 50);
        expect(errors).toEqual([
            expect.objectContaining({
                msg: "NodeKit Telemetry: disabling ClickHouse table 'broken'",
                err: expect.objectContaining({
                    message: "NodeKit Telemetry: invalid column descriptor for 'broken.count'",
                }),
            }),
        ]);
        expect(post).toHaveBeenCalledTimes(1);
        expect(post.mock.calls[0][1]).toBe('INSERT INTO telemetry.healthy (count) Values (3)');
    },
);
