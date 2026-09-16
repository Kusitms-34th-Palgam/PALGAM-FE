import { useChannelCategoryHeatmap } from '@/hooks/queries/dashboard/useChannelCategoryHeatmap';
import { useDashboardSummary } from '@/hooks/queries/dashboard/useDashboardSummary';
import { useRankings } from '@/hooks/queries/dashboard/useRankings';
import { useTopSignals } from '@/hooks/queries/dashboard/useTopSignals';
import { useFitScale } from '@/hooks/useFitScale';
import { useLastVisitDate } from '@/hooks/useLastVisitDate';
import { CategoryHeatmap } from '@/widgets/home/CategoryHeatmap';
import { CumulativeTrend } from '@/widgets/home/CumulativeTrend';
import {
  isValidChannelCategoryHeatmap,
  toCategoryHeatmapProps,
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
  const { data } = useDashboardSummary();
  const { data: myDivisionTopSignals } = useTopSignals();
  const { data: allDivisionTopSignals } = useTopSignals({
    businessScope: 'ALL',
  });
  const { data: productRankings } = useRankings({ type: 'PRODUCT' });
  const { data: keywordRankings } = useRankings({ type: 'KEYWORD' });
  const { data: channelCategoryHeatmap } = useChannelCategoryHeatmap();
  const lastVisitDate = useLastVisitDate();
  const { containerRef, contentRef, scale } = useFitScale();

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
          isLoading={!data}
        />
        <div className="flex w-full gap-3.5">
          <WeeklySummary
            isLoading={!data}
            weeklyInsightProps={{
              title: '이번 주 동향',
              description: data?.weeklyTrendSummary ?? '',
            }}
            newSignalProps={toMetricCardProps(
              data?.newSignalCount ?? 0,
              data?.newSignalWeekOverWeekChange ?? 0
            )}
            risingSignalProps={toMetricCardProps(
              data?.risingSignalCount ?? 0,
              data?.risingSignalWeekOverWeekChange ?? 0
            )}
            highScoreSignalProps={toMetricCardProps(
              data?.highScoreSignalCount ?? 0,
              data?.highScoreSignalWeekOverWeekChange ?? 0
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
            isLoading={!myDivisionTopSignals || !allDivisionTopSignals}
          />
          <TopRanking
            leftTabLabel="주요 제품"
            rightTabLabel="주요 키워드"
            leftItems={toTopRankingItems(productRankings?.items ?? [])}
            rightItems={toTopRankingItems(keywordRankings?.items ?? [])}
            isLoading={!productRankings || !keywordRankings}
          />
        </div>
        <div className="flex w-full items-center gap-3.5">
          <CumulativeTrend />
          {channelCategoryHeatmap &&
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
