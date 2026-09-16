import type { TopSignalsResponse } from '@/types/dashboard/topSignals';
import type { MetricCardProps } from '@/widgets/home/MetricCard';
import type { SeedWatchListItem } from '@/widgets/home/SeedWatchList';

export function toMetricCardProps(
  value: number,
  weekOverWeekChange: number
): Omit<MetricCardProps, 'className' | 'badgeText'> {
  return {
    value,
    rankChangeDirection:
      weekOverWeekChange > 0 ? 'up' : weekOverWeekChange < 0 ? 'down' : 'none',
    rankChangeCount: Math.abs(weekOverWeekChange),
  };
}

export function toSeedWatchListItems(
  items: TopSignalsResponse['data']['items']
): SeedWatchListItem[] {
  return items.map(
    ({ rank, title, relationType, overallScore, scoreChange }) => ({
      rank,
      title,
      property: relationType,
      score: overallScore,
      rankChangeDirection:
        scoreChange > 0 ? 'up' : scoreChange < 0 ? 'down' : 'none',
      rankChangeCount: Math.abs(scoreChange),
    })
  );
}

export function toScoreDistributionCounts(
  scoreDistribution: { level: number; count: number }[]
): [number, number, number, number, number] {
  const counts: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  scoreDistribution.forEach(({ level, count }) => {
    counts[level - 1] = count;
  });
  return counts;
}
