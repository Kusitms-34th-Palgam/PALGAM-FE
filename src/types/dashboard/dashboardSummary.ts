type SignalMetric = {
  count: number;
  weekOverWeekChange: number;
};

export type DashboardSummaryResponse = {
  success: boolean;
  data: {
    userName: string;
    newSeedCountSinceLastVisit: number;
    weeklyTrendSummary: string;
    newSignalCount: SignalMetric;
    risingSignalCount: SignalMetric;
    highScoreSignalCount: SignalMetric;
    scoreDistribution: { tier: number; count: number }[];
  };
};
