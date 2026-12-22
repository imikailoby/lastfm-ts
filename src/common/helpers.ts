import type { QueryParams } from './apiClient.types';

export function getRequestUrlParams<ParamsType = unknown>(params: QueryParams<ParamsType>): URLSearchParams {
    const definedParams = Object.entries({ ...params, format: 'json' }).filter(([, value]) => value !== undefined);

    return new URLSearchParams(definedParams);
}
