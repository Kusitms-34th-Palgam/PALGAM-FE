import { useState } from 'react';
import {
  HOME_CATEGORY_HEATMAP_MOCK,
  HOME_CUMULATIVE_TREND_MOCK,
  HOME_GREETING_MOCK,
  HOME_SEED_WATCHLIST_MOCK,
  HOME_TOP_RANKING_MOCK,
  HOME_WEEKLY_SUMMARY_MOCK,
} from '@/mocks/homeData';
import { CategoryHeatmap } from '@/widgets/home/CategoryHeatmap';
import { CumulativeTrend } from '@/widgets/home/CumulativeTrend';
import { HomeGreeting } from '@/widgets/home/HomeGreeting';
import { SeedWatchList } from '@/widgets/home/SeedWatchList';
import { TopRanking } from '@/widgets/home/TopRanking';
import { WeeklySummary } from '@/widgets/home/WeeklySummary';

export function HomePage() {
  const [periodUnit, setPeriodUnit] = useState('주간');

  return (
    <div className="bg-background-secondary flex flex-1 justify-center px-8 pt-16.75 pb-8">
      <div className="flex w-[1588px] flex-col gap-4">
        <HomeGreeting {...HOME_GREETING_MOCK} />
        <div className="flex w-full gap-3.5">
          <WeeklySummary {...HOME_WEEKLY_SUMMARY_MOCK} />
          <SeedWatchList items={HOME_SEED_WATCHLIST_MOCK} />
          <TopRanking {...HOME_TOP_RANKING_MOCK} />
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
