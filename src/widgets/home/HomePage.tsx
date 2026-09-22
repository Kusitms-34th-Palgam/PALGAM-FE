import { useChannelCategoryHeatmap } from '@/hooks/queries/dashboard/useChannelCategoryHeatmap';
import { useCumulativeTrend } from '@/hooks/queries/dashboard/useCumulativeTrend';
import { useDashboardSummary } from '@/hooks/queries/dashboard/useDashboardSummary';
import { useRankings } from '@/hooks/queries/dashboard/useRankings';
import { useTopSignals } from '@/hooks/queries/dashboard/useTopSignals';
import { useFitScale } from '@/hooks/useFitScale';
import { useLastVisitDate } from '@/hooks/useLastVisitDate';
import { useStuckLoadingAlert } from '@/hooks/useStuckLoadingAlert';
import { CategoryHeatmap } from '@/widgets/home/CategoryHeatmap';
import { CumulativeTrend } from '@/widgets/home/CumulativeTrend';
import {
  isValidChannelCategoryHeatmap,
  toCategoryHeatmapProps,
  toCumulativeTrendDataPoints,
  toMetricCardProps,
  toScoreDistributionCounts,
  toSeedWatchListItems,
  toTopRankingItems,
} from '@/widgets/home/helpers';
import { HomeGreeting } from '@/widgets/home/HomeGreeting';
import { SeedWatchList } from '@/widgets/home/SeedWatchList';
import { TopRanking } from '@/widgets/home/TopRanking';
import { WeeklySummary } from '@/widgets/home/WeeklySummary';

export function HomePage() {
  const { data, isPending: isSummaryPending } = useDashboardSummary();
  const { data: myDivisionTopSignals, isPending: isMyDivisionPending } =
    useTopSignals();
  const { data: allDivisionTopSignals, isPending: isAllDivisionPending } =
    useTopSignals({
      businessScope: 'ALL',
    });
  const { data: keywordRankings, isPending: isKeywordRankingsPending } =
    useRankings();
  const { data: weeklyTrend, isPending: isWeeklyTrendPending } =
    useCumulativeTrend({ period: 'WEEKLY' });
  const { data: dailyTrend, isPending: isDailyTrendPending } =
    useCumulativeTrend({ period: 'DAILY' });
  const {
    data: channelCategoryHeatmap,
    isPending: isChannelCategoryHeatmapPending,
  } = useChannelCategoryHeatmap();
  const lastVisitDate = useLastVisitDate();
  const { containerRef, contentRef, scale } = useFitScale();

  const isLoading =
    isSummaryPending ||
    isMyDivisionPending ||
    isAllDivisionPending ||
    isKeywordRankingsPending ||
    isWeeklyTrendPending ||
    isDailyTrendPending ||
    isChannelCategoryHeatmapPending;

  useStuckLoadingAlert(isLoading, {
    '대시보드 요약': isSummaryPending,
    '내 사업부 주목할 시드': isMyDivisionPending,
    '전체 사업부 주목할 시드': isAllDivisionPending,
    '주요 키워드 랭킹': isKeywordRankingsPending,
    '누적 추이(주간)': isWeeklyTrendPending,
    '누적 추이(일간)': isDailyTrendPending,
    '카테고리 히트맵': isChannelCategoryHeatmapPending,
  });

  return (
    <div
      ref={containerRef}
      className="bg-background-secondary flex h-screen items-center justify-center overflow-hidden"
    >
      <div
        ref={contentRef}
        className="flex w-[1588px] flex-col gap-4 px-8 pt-16.75 pb-8"
        style={{ transform: `scale(${scale})` }}
      >
        <HomeGreeting
          userName={data?.userName ?? ''}
          newSeedCount={data?.newSeedCountSinceLastVisit ?? 0}
          lastVisitDate={lastVisitDate}
          isLoading={isLoading}
        />
        <div className="flex w-full gap-3.5">
          <WeeklySummary
            isLoading={isLoading}
            weeklyInsightProps={{
              title: '이번 주 동향',
              description: data?.weeklyTrendSummary ?? '',
            }}
            newSignalProps={toMetricCardProps(
              data?.newSignalCount?.count ?? 0,
              data?.newSignalCount?.weekOverWeekChange ?? 0
            )}
            risingSignalProps={toMetricCardProps(
              data?.risingSignalCount?.count ?? 0,
              data?.risingSignalCount?.weekOverWeekChange ?? 0
            )}
            highScoreSignalProps={toMetricCardProps(
              data?.highScoreSignalCount?.count ?? 0,
              data?.highScoreSignalCount?.weekOverWeekChange ?? 0
            )}
            trendScoreDistributionProps={{
              counts: toScoreDistributionCounts(data?.scoreDistribution ?? []),
            }}
          />
          <SeedWatchList
            myDivisionItems={toSeedWatchListItems(
              myDivisionTopSignals?.items ?? []
            )}
            allDivisionItems={toSeedWatchListItems(
              allDivisionTopSignals?.items ?? []
            )}
            isLoading={isLoading}
          />
          <TopRanking
            items={toTopRankingItems(keywordRankings?.items ?? [])}
            isLoading={isLoading}
          />
        </div>
        <div className="flex w-full items-center gap-3.5">
          <CumulativeTrend
            weeklyData={toCumulativeTrendDataPoints(weeklyTrend?.items ?? [])}
            dailyData={toCumulativeTrendDataPoints(dailyTrend?.items ?? [])}
            isLoading={isLoading}
          />
          {!isLoading &&
          channelCategoryHeatmap &&
          isValidChannelCategoryHeatmap(channelCategoryHeatmap) ? (
            <CategoryHeatmap
              {...toCategoryHeatmapProps(channelCategoryHeatmap)}
            />
          ) : (
            <CategoryHeatmap isLoading />
          )}
        </div>
      </div>
    </div>
  );
}
