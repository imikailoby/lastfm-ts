import { getRequestUrlParams } from './helpers';

describe('helpers', () => {
    it('getRequestUrlParams()', () => {
        const params = getRequestUrlParams({
            method: 'test',
            api_key: '123',
        });

        expect(params).toBeInstanceOf(URLSearchParams);
        expect(params.get('format')).toBe('json');
        expect(params.get('method')).toBe('test');
        expect(params.get('api_key')).toBe('123');
    });

    it('getRequestUrlParams() omits undefined params and keeps other falsy values', () => {
        const params = getRequestUrlParams({
            method: 'test',
            api_key: '123',
            page: undefined,
            autocorrect: '0',
            lang: '',
        });

        expect(params.toString()).toBe('method=test&api_key=123&autocorrect=0&lang=&format=json');
    });
});
