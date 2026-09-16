import { useState } from 'react';
import { useDashboardSummary } from '@/hooks/queries/dashboard/useDashboardSummary';
import { useRankings } from '@/hooks/queries/dashboard/useRankings';
import { useTopSignals } from '@/hooks/queries/dashboard/useTopSignals';
import { useLastVisitDate } from '@/hooks/useLastVisitDate';
import {
  HOME_CATEGORY_HEATMAP_MOCK,
  HOME_CUMULATIVE_TREND_MOCK,
} from '@/mocks/homeData';
import { CategoryHeatmap } from '@/widgets/home/CategoryHeatmap';
import { CumulativeTrend } from '@/widgets/home/CumulativeTrend';
import {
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
  const [periodUnit, setPeriodUnit] = useState('주간');
  const { data } = useDashboardSummary();
  const { data: myDivisionTopSignals } = useTopSignals();
  const { data: allDivisionTopSignals } = useTopSignals({
    businessScope: 'ALL',
  });
  const { data: productRankings } = useRankings({ type: 'PRODUCT' });
  const { data: keywordRankings } = useRankings({ type: 'KEYWORD' });
  const lastVisitDate = useLastVisitDate();

  if (
    !data ||
    !myDivisionTopSignals ||
    !allDivisionTopSignals ||
    !productRankings ||
    !keywordRankings
  )
    return null;

  return (
    <div className="bg-background-secondary flex flex-1 justify-center px-8 pt-16.75 pb-8">
      <div className="flex w-[1588px] flex-col gap-4">
        <HomeGreeting
          userName={data.userName}
          newSeedCount={data.newSeedCountSinceLastVisit}
          lastVisitDate={lastVisitDate}
        />
        <div className="flex w-full gap-3.5">
          <WeeklySummary
            weeklyInsightProps={{
              title: '이번 주 동향',
              description: data.weeklyTrendSummary,
            }}
            newSignalProps={toMetricCardProps(
              data.newSignalCount,
              data.newSignalWeekOverWeekChange
            )}
            risingSignalProps={toMetricCardProps(
              data.risingSignalCount,
              data.risingSignalWeekOverWeekChange
            )}
            highScoreSignalProps={toMetricCardProps(
              data.highScoreSignalCount,
              data.highScoreSignalWeekOverWeekChange
            )}
            trendScoreDistributionProps={{
              counts: toScoreDistributionCounts(data.scoreDistribution),
            }}
          />
          <SeedWatchList
            myDivisionItems={toSeedWatchListItems(myDivisionTopSignals.items)}
            allDivisionItems={toSeedWatchListItems(allDivisionTopSignals.items)}
          />
          <TopRanking
            leftTabLabel="주요 제품"
            rightTabLabel="주요 키워드"
            leftItems={toTopRankingItems(productRankings.items)}
            rightItems={toTopRankingItems(keywordRankings.items)}
          />
        </div>
        <div className="flex w-full items-center gap-3.5">
          <CumulativeTrend
            data={HOME_CUMULATIVE_TREND_MOCK}
            periodUnit={periodUnit}
            onPeriodUnitChange={setPeriodUnit}
          />
          <CategoryHeatmap {...HOME_CATEGORY_HEATMAP_MOCK} />
        </div>
      </div>
    </div>
  );
}
