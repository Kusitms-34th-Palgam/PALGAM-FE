import { baseApi } from '@/api/baseApi';

type DashboardSummaryResponse = {
  success: boolean;
  data: {
    userName: string;
    newSeedCountSinceLastVisit: number;
    weeklyTrendSummary: string;
    newSignalCount: number;
    newSignalWeekOverWeekChange: number;
    risingSignalCount: number;
    risingSignalWeekOverWeekChange: number;
    highScoreSignalCount: number;
    highScoreSignalWeekOverWeekChange: number;
    scoreDistribution: { level: number; count: number }[];
  };
};

export const dashboardService = {
  getSummary: () =>
    baseApi
      .get<DashboardSummaryResponse>('/dashboard/summary')
      .then((res) => res.data.data),
};
