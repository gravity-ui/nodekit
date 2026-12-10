import axios from 'axios';

import {NodeKit} from '..';

test('preserves zero and sends SQL NULL for unavailable numeric telemetry', () => {
    jest.useFakeTimers();
    const instance = axios.create();
    const post = jest.spyOn(instance, 'post').mockResolvedValue({});
    jest.spyOn(axios, 'create').mockReturnValue(instance);
    const listeners = jest.spyOn(process, 'on');

    try {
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
    } finally {
        for (const [event, listener] of listeners.mock.calls) {
            if (event === 'SIGTERM' || event === 'SIGINT') {
                process.removeListener(event, listener);
            }
        }
        jest.restoreAllMocks();
        jest.useRealTimers();
    }
});

test.each([null, undefined, 'unknown', {type: 'unknown'}, {type: 'number', nullable: 'yes'}])(
    'reports the table and column for invalid descriptor %p at initialization',
    (descriptor) => {
        expect(
            () =>
                new NodeKit({
                    config: {
                        appTelemetryChAuth: 'user:password',
                        appTelemetryChHost: 'localhost',
                        appTelemetryChDatabase: 'telemetry',
                        // @ts-expect-error JavaScript callers can supply invalid column descriptors.
                        appTelemetryChTables: {events: {count: descriptor}},
                    },
                }),
        ).toThrow("invalid column descriptor for 'events.count'");
    },
);
