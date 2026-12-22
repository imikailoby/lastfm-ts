import { API_ENDPOINT, API_VERSION } from '../constants/global';
import type { ApiClientError, QueryParams } from './apiClient.types';
import { getRequestUrlParams } from './helpers';

export class ApiClient implements ApiClientInterface {
    private baseUrl: string = `${API_ENDPOINT}/${API_VERSION}`;

    public async get<ResponseType = unknown, ParamsType = unknown>(
        params: QueryParams<ParamsType>,
    ): Promise<ResponseType> {
        const urlParams = getRequestUrlParams<ParamsType>(params);
        const response = await fetch(`${this.baseUrl}/?${urlParams}`, {
            method: 'GET',
        });

        let data: unknown;
        try {
            data = await response.json();
        } catch (error) {
            if (response.ok || !(error instanceof SyntaxError)) {
                throw error;
            }
            throw new Error(`Last.fm API responded with HTTP ${response.status} and a non-JSON body`, { cause: error });
        }

        if (!response.ok) {
            throw data as ApiClientError;
        }

        return data as ResponseType;
    }
}

interface ApiClientInterface {
    get<ResponseType = unknown, ParamsType = unknown>(params: QueryParams<ParamsType>): Promise<ResponseType>;
}
