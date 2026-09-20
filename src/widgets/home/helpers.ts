import { BUSINESS_DIVISION_ORDER } from '@/constants/businessDivisionStyle';
import type { ChannelCategoryHeatmapResponse } from '@/types/dashboard/channelCategoryHeatmap';
import type { CumulativeTrendResponse } from '@/types/dashboard/cumulativeTrend';
import type { RankingsResponse } from '@/types/dashboard/rankings';
import type { TopSignalsResponse } from '@/types/dashboard/topSignals';
import type { BusinessDivision } from '@/types/businessDivision';
import type {
  CategoryHeatmapData,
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
    ({ rank, title, businessDivision, overallScore, scoreChange }) => ({
      rank,
      title,
      businessDivision,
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
      BUSINESS_DIVISION_ORDER.map((businessDivision) => [
        businessDivision,
        categories.find(
          (category) => category.businessDivision === businessDivision
        )?.count ?? 0,
      ])
    ) as Record<BusinessDivision, number>,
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
): CategoryHeatmapData {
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
    ) as CategoryHeatmapData['channels'],
    categories: data.rows.map(
      (row) => row.megaTrend
    ) as CategoryHeatmapData['categories'],
    cells: data.rows.map((row) =>
      row.cells.map((cell) => ({
        level: levelOf(cell.count),
        number: cell.count,
      }))
    ) as CategoryHeatmapData['cells'],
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
