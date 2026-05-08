import type { BaseQueryFn } from '@reduxjs/toolkit/query';
import axios from 'axios';
import type { AxiosRequestConfig, AxiosError } from 'axios';

interface AxiosBaseQueryArgs {
  baseUrl: string;
}

interface QueryArgs {
  url: string;
  method?: AxiosRequestConfig['method'];
  data?: AxiosRequestConfig['data'];
  params?: AxiosRequestConfig['params'];
}

interface QueryError {
  status: number;
  data: unknown;
}

export const axiosBaseQuery = (
  { baseUrl }: AxiosBaseQueryArgs
): BaseQueryFn<QueryArgs, unknown, QueryError> =>
  async ({ url, method = 'GET', data, params }) => {
    try {
      const result = await axios({
        url: baseUrl + url,
        method,
        data,
        params,
        withCredentials: true,
      });
      return { data: result.data };
    } catch (axiosError) {
      const err = axiosError as AxiosError;
      return {
        error: {
          status: err.response?.status ?? 500,
          data: err.response?.data,
        },
      };
    }
  };
