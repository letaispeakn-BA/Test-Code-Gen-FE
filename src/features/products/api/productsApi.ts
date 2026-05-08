import { api } from '@/core/api';
import type { Product, PaginatedResponse, FilterMetadata, SearchResult } from '@/core/models';

interface GetProductsParams {
  page?: number;
  pageSize?: number;
  categories?: string[];
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  availability?: string[];
  sortBy?: string;
}

interface SearchProductsParams {
  query: string;
  limit?: number;
}

export const productsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getProducts: builder.query<PaginatedResponse<Product>, GetProductsParams>({
      query: (params) => ({
        url: '/products',
        params: {
          page: params.page ?? 1,
          pageSize: params.pageSize ?? 12,
          categories: params.categories?.join(','),
          brands: params.brands?.join(','),
          minPrice: params.minPrice,
          maxPrice: params.maxPrice,
          rating: params.rating,
          availability: params.availability?.join(','),
          sortBy: params.sortBy ?? 'recommended',
        },
      }),
      providesTags: ['Products'],
    }),
    searchProducts: builder.query<SearchResult, SearchProductsParams>({
      query: ({ query, limit = 10 }) => ({
        url: '/products/search',
        params: { q: query, limit },
      }),
      providesTags: ['Search'],
    }),
    getFilterMetadata: builder.query<FilterMetadata, void>({
      query: () => ({ url: '/products/filters' }),
      providesTags: ['Filters'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useSearchProductsQuery,
  useGetFilterMetadataQuery,
} = productsApi;
