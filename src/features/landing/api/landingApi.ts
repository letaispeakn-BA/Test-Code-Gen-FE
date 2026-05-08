import { api } from '@/core/api';
import type { LandingPageData } from '@/core/models';

export const landingApi = api.injectEndpoints({
  endpoints: (builder) => ({
    getLandingPage: builder.query<LandingPageData, void>({
      query: () => ({ url: '/landing-page' }),
      providesTags: ['LandingPage'],
    }),
  }),
});

export const { useGetLandingPageQuery } = landingApi;
