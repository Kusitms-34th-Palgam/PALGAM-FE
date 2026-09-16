export type DashboardSummaryResponse = {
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
