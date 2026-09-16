import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';
import type { ChannelCategoryHeatmapResponse } from '@/types/dashboard/channelCategoryHeatmap';
import type { CumulativeTrendResponse } from '@/types/dashboard/cumulativeTrend';
import type { RankingsResponse } from '@/types/dashboard/rankings';
import type { TopSignalsResponse } from '@/types/dashboard/topSignals';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import type {
  CategoryHeatmapProps,
  HeatmapCell,
} from '@/widgets/home/CategoryHeatmap';
import type { CumulativeTrendDataPoint } from '@/widgets/home/CumulativeTrend';
import type { MetricCardProps } from '@/widgets/home/MetricCard';
import type { SeedWatchListItem } from '@/widgets/home/SeedWatchList';
import type { TopRankingItem } from '@/widgets/home/TopRanking';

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

export function toTopRankingItems(
  items: RankingsResponse['data']['items']
): TopRankingItem[] {
  const maxValue = Math.max(...items.map(({ count }) => count));
  return items.map(({ name, count }) => ({
    id: name,
    label: name,
    value: count,
    maxValue,
  }));
}

export function toCumulativeTrendDataPoints(
  items: CumulativeTrendResponse['data']['items']
): CumulativeTrendDataPoint[] {
  return items.map(({ period, categories }) => ({
    label: period,
    values: Object.fromEntries(
      SEED_POOL_PROPERTY_ORDER.map((property) => [
        property,
        categories.find((category) => category.relationType === property)
          ?.count ?? 0,
      ])
    ) as Record<SeedPoolProperty, number>,
  }));
}

export function isValidChannelCategoryHeatmap(
  data: ChannelCategoryHeatmapResponse['data']
): boolean {
  const cellCount = data.rows[0]?.cells.length;
  return (
    data.rows.length > 0 &&
    data.rows.every((row) => row.cells.length === cellCount)
  );
}

export function toCategoryHeatmapProps(
  data: ChannelCategoryHeatmapResponse['data']
): CategoryHeatmapProps {
  const sortedCounts = data.rows
    .flatMap((row) => row.cells.map((cell) => cell.count))
    .sort((a, b) => a - b);

  const levelOf = (count: number): HeatmapCell['level'] => {
    const rank = sortedCounts.indexOf(count);
    const bucket = Math.floor((rank / sortedCounts.length) * 5);
    return (Math.min(bucket, 4) + 1) as HeatmapCell['level'];
  };

  return {
    channels: data.rows[0].cells.map(
      (cell) => cell.channel
    ) as CategoryHeatmapProps['channels'],
    categories: data.rows.map(
      (row) => row.megaTrend
    ) as CategoryHeatmapProps['categories'],
    cells: data.rows.map((row) =>
      row.cells.map((cell) => ({
        level: levelOf(cell.count),
        number: cell.count,
      }))
    ) as CategoryHeatmapProps['cells'],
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
