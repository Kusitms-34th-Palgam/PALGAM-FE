import { baseApi } from '@/api/baseApi';
import type { DashboardSummaryResponse } from '@/types/dashboard/dashboardSummary';

export const dashboardService = {
  getSummary: () =>
    baseApi
      .get<DashboardSummaryResponse>('/dashboard/summary')
      .then((res) => res.data.data),
};
