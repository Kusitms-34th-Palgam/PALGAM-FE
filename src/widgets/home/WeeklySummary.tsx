import { MetricCard, type MetricCardProps } from '@/widgets/home/MetricCard';
import { WeeklySummarySkeleton } from '@/widgets/home/skeleton/WeeklySummarySkeleton';
import {
  TrendScoreDistribution,
  type TrendScoreDistributionProps,
} from '@/widgets/home/TrendScoreDistribution';
import {
  WeeklyInsight,
  type WeeklyInsightProps,
} from '@/widgets/home/WeeklyInsight';
import { cn } from '@/utils/cn';

type WeeklySummaryProps = {
  className?: string;
  isLoading?: boolean;
  weeklyInsightProps: Omit<WeeklyInsightProps, 'className'>;
  newSignalProps: Omit<MetricCardProps, 'className' | 'badgeText'>;
  risingSignalProps: Omit<MetricCardProps, 'className' | 'badgeText'>;
  highScoreSignalProps: Omit<MetricCardProps, 'className' | 'badgeText'>;
  trendScoreDistributionProps: Omit<TrendScoreDistributionProps, 'className'>;
};

export function WeeklySummary({
  className,
  isLoading,
  weeklyInsightProps,
  newSignalProps,
  risingSignalProps,
  highScoreSignalProps,
  trendScoreDistributionProps,
}: WeeklySummaryProps) {
  if (isLoading) {
    return <WeeklySummarySkeleton className={className} />;
  }

  return (
    <div className={cn('flex w-[638px] flex-col gap-0.5', className)}>
      <WeeklyInsight {...weeklyInsightProps} />
      <div className="flex w-full items-center gap-0.5">
        <MetricCard badgeText="신규 Signal" {...newSignalProps} />
        <MetricCard badgeText="급상승 Signal" {...risingSignalProps} />
        <MetricCard badgeText="고득점 Signal" {...highScoreSignalProps} />
      </div>
      <TrendScoreDistribution {...trendScoreDistributionProps} />
    </div>
  );
}
