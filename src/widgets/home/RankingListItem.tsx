import { Badge } from '@/components/Badge';
import { RankChange } from '@/components/RankChange';
import { SingleBadge } from '@/components/SingleBadge';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import { formatScore } from '@/utils/formatNumber';

type RankingListItemProps = {
  rank: number;
  title: string;
  businessDivision: BusinessDivision;
  score: number;
  rankChangeDirection?: 'up' | 'down' | 'none';
  rankChangeCount: number;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function RankingListItem({
  rank,
  title,
  businessDivision,
  score,
  rankChangeDirection = 'up',
  rankChangeCount,
  selected = false,
  onClick,
  className,
}: RankingListItemProps) {
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={cn(
        'flex w-full items-center gap-6 rounded-md p-3 text-left',
        selected
          ? 'bg-background-secondary-darker'
          : 'bg-background-normal hover:bg-background-secondary',
        className
      )}
    >
      <p className="text-body-2 text-foreground-normal shrink-0">{rank}</p>
      <div className="flex min-w-0 flex-1 items-center gap-5">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-1.5">
          <p className="text-body-3 text-foreground-normal w-full truncate">
            {title}
          </p>
          <div className="flex items-center gap-1">
            <SingleBadge
              businessDivision={businessDivision}
              tone="Natural"
              size="S"
            />
            <Badge tone="Light" color="Dark" size="S">
              {formatScore(Math.floor(score), 0)}
            </Badge>
          </div>
        </div>
        <RankChange
          direction={rankChangeDirection}
          count={rankChangeCount}
          className="shrink-0"
        />
      </div>
    </Wrapper>
  );
}
