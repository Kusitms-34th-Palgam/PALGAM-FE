import type { MetricCardProps } from '@/widgets/home/MetricCard';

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

export function toScoreDistributionCounts(
  scoreDistribution: { level: number; count: number }[]
): [number, number, number, number, number] {
  const counts: [number, number, number, number, number] = [0, 0, 0, 0, 0];
  scoreDistribution.forEach(({ level, count }) => {
    counts[level - 1] = count;
  });
  return counts;
}
