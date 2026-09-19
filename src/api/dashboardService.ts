import { baseApi } from '@/api/baseApi';
import type { ChannelCategoryHeatmapResponse } from '@/types/dashboard/channelCategoryHeatmap';
import type {
  CumulativeTrendParams,
  CumulativeTrendResponse,
} from '@/types/dashboard/cumulativeTrend';
import type { DashboardSummaryResponse } from '@/types/dashboard/dashboardSummary';
import type { RankingsResponse } from '@/types/dashboard/rankings';
import type {
  TopSignalsParams,
  TopSignalsResponse,
} from '@/types/dashboard/topSignals';

export const dashboardService = {
  getSummary: () =>
    baseApi
      .get<DashboardSummaryResponse>('/dashboard/summary')
      .then((res) => res.data.data),

  getCumulativeTrend: (params: CumulativeTrendParams) =>
    baseApi
      .get<CumulativeTrendResponse>('/dashboard/trends', { params })
      .then((res) => res.data.data),

  getTopSignals: (params: TopSignalsParams) =>
    baseApi
      .get<TopSignalsResponse>('/dashboard/top-signals', { params })
      .then((res) => res.data.data),

  getRankings: () =>
    baseApi
      .get<RankingsResponse>('/dashboard/rankings')
      .then((res) => res.data.data),

  getChannelCategoryHeatmap: () =>
    baseApi
      .get<ChannelCategoryHeatmapResponse>(
        '/dashboard/channel-category-heatmap'
      )
      .then((res) => res.data.data),
};
