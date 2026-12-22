import { API_ENDPOINT, API_VERSION } from '../constants/global';
import { ApiClient } from './apiClient';
import type { RequiredQueryParams } from './apiClient.types';

const okResponse = {
    json: () => Promise.resolve({}),
    ok: true,
};

const errorBody = { error: 6, message: 'User not found' };

const errorResponse = {
    json: () => Promise.resolve(errorBody),
    ok: false,
};

const mockedBaseUrl = `${API_ENDPOINT}/${API_VERSION}`;

const mockedRequiredParams: RequiredQueryParams = {
    method: 'test',
    api_key: 'testkey',
};

describe('ApiClient', () => {
    let apiClient: ApiClient;

    beforeEach(() => {
        apiClient = new ApiClient();
        (global.fetch as jest.Mock) = jest.fn(() => Promise.resolve(okResponse));
    });

    afterEach(() => {
        (fetch as jest.Mock).mockClear();
    });

    it('creates class instance', () => {
        expect(apiClient).toBeInstanceOf(ApiClient);
    });

    describe('get()', () => {
        it('calls the endpoint correctly', () => {
            apiClient.get(mockedRequiredParams);

            expect(fetch).toHaveBeenNthCalledWith(
                1,
                `${mockedBaseUrl}/?method=${mockedRequiredParams.method}&api_key=${mockedRequiredParams.api_key}&format=json`,
                {
                    method: 'GET',
                },
            );
        });

        it('throws an error when response is not ok', async () => {
            (global.fetch as jest.Mock) = jest.fn(() => Promise.resolve(errorResponse));

            await expect(apiClient.get(mockedRequiredParams)).rejects.toEqual(errorBody);

            expect(fetch).toHaveBeenNthCalledWith(
                1,
                `${mockedBaseUrl}/?method=${mockedRequiredParams.method}&api_key=${mockedRequiredParams.api_key}&format=json`,
                {
                    method: 'GET',
                },
            );
        });

        it('reports the HTTP status when an error body is not JSON', async () => {
            const parseError = new SyntaxError('Unexpected token <');
            (global.fetch as jest.Mock) = jest.fn(() =>
                Promise.resolve({ json: () => Promise.reject(parseError), ok: false, status: 502 }),
            );

            await expect(apiClient.get(mockedRequiredParams)).rejects.toMatchObject({
                message: 'Last.fm API responded with HTTP 502 and a non-JSON body',
                cause: parseError,
            });
        });

        it('keeps the parse error when a successful body is not JSON', async () => {
            const parseError = new SyntaxError('Unexpected token <');
            (global.fetch as jest.Mock) = jest.fn(() =>
                Promise.resolve({ json: () => Promise.reject(parseError), ok: true, status: 200 }),
            );

            await expect(apiClient.get(mockedRequiredParams)).rejects.toBe(parseError);
        });
    });
});
