import { baseApi } from '@/api/baseApi';
import type { MegatrendListResponse } from '@/types/megatrend/megatrend';

export const megatrendService = {
  getMegatrends: () =>
    baseApi
      .get<MegatrendListResponse>('/megatrend')
      .then((res) => res.data.data),
};
