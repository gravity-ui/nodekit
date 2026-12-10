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
                appTelemetryChTables: {metrics: {count: 'nullableNumber'}},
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
        ctx.stats({requestTime: undefined});
        jest.advanceTimersByTime(100);
        expect(post).toHaveBeenCalledWith(
            expect.any(String),
            'INSERT INTO telemetry.metrics (count) Values (7),(0),(NULL),(NULL),(NULL),(NULL),(NULL),(7),(NULL),(NULL)',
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
