import { baseApi } from '@/api/baseApi';
import type { DashboardSummaryResponse } from '@/types/dashboard/dashboardSummary';
import type {
  TopSignalsParams,
  TopSignalsResponse,
} from '@/types/dashboard/topSignals';

export const dashboardService = {
  getSummary: () =>
    baseApi
      .get<DashboardSummaryResponse>('/dashboard/summary')
      .then((res) => res.data.data),

  getTopSignals: (params: TopSignalsParams) =>
    baseApi
      .get<TopSignalsResponse>('/dashboard/top-signals', { params })
      .then((res) => res.data.data),
};
