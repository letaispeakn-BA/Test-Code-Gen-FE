import { createApi } from '@reduxjs/toolkit/query/react';
import { axiosBaseQuery } from './axiosBaseQuery';

const API_BASE_URL = import.meta.env.VITE_API_URL ?? '/api';

export const api = createApi({
  reducerPath: 'api',
  baseQuery: axiosBaseQuery({ baseUrl: API_BASE_URL }),
  tagTypes: ['LandingPage', 'Products', 'Categories', 'Filters', 'Search'],
  endpoints: () => ({}),
});
