import { Badge } from '@/components/Badge';
import { RankChange } from '@/components/RankChange';
import { CountUp } from '@/components/effects/CountUp';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
import { cn } from '@/utils/cn';

export type MetricCardProps = {
  badgeText: string;
  value: number;
  rankChangeDirection: 'up' | 'down' | 'none';
  rankChangeCount: number;
  className?: string;
};

export function MetricCard({
  badgeText,
  value,
  rankChangeDirection,
  rankChangeCount,
  className,
}: MetricCardProps) {
  return (
    <div
      className={cn(
        'bg-background-normal flex h-[162px] w-[211.333px] flex-col items-start overflow-clip px-6 py-4',
        className
      )}
    >
      <Badge size="S" tone="Light" color="Dark">
        {badgeText}
      </Badge>
      <div className="flex min-h-px w-full flex-[1_0_0] flex-col items-start justify-end gap-1">
        <p className="text-display-3 text-foreground-secondary">
          <CountUp to={value} duration={HOME_REVEAL_DURATION} />
        </p>
        <div className="flex items-center gap-2">
          <p className="text-body-2 text-foreground-secondary-lighter">
            지난 주 대비
          </p>
          <RankChange
            size="L"
            direction={rankChangeDirection}
            count={rankChangeCount}
          />
        </div>
      </div>
    </div>
  );
}
