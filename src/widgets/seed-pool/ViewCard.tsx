import { IconButton } from '@/components/IconButton';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import { formatScore } from '@/utils/formatNumber';
import { SingleBadge } from '@/components/SingleBadge';

export type ViewCardProps = {
  businessDivision: BusinessDivision;
  title: string;
  hashtags: string[];
  score: number;
  date: string;
  bookmarked?: boolean;
  onIconClick?: () => void;
  className?: string;
};

export function ViewCard({
  businessDivision,
  title,
  hashtags,
  score,
  date,
  bookmarked = false,
  onIconClick,
  className,
}: ViewCardProps) {
  return (
    <div
      className={cn(
        'bg-background-normal hover:bg-background-secondary flex w-full flex-col items-start gap-2 rounded px-5 py-3.5',
        className
      )}
    >
      <div className="flex w-full items-center justify-between">
        <SingleBadge businessDivision={businessDivision} size="S" />
        <IconButton
          selected={bookmarked}
          onClick={onIconClick}
          aria-label={bookmarked ? '북마크 해제' : '북마크 추가'}
          aria-pressed={bookmarked}
          className="cursor-pointer"
        />
      </div>
      <div className="flex w-full flex-col items-start gap-1">
        <div className="flex w-full items-start gap-2">
          <p className="text-title-3 text-foreground-normal min-w-0 flex-1 wrap-break-word">
            {title}
          </p>
          <p className="text-title-5 text-foreground-primary shrink-0 whitespace-nowrap">
            {formatScore(Math.floor(score), 0)}
          </p>
        </div>
        <div className="flex w-full items-start justify-between">
          <div className="text-body-4 flex min-w-0 flex-1 flex-wrap items-center gap-2">
            {hashtags.map((tag, index) => (
              <span
                key={`${index}-${tag}`}
                className="flex items-center whitespace-nowrap"
              >
                <span className="text-foreground-tetiary">#</span>
                <span className="text-foreground-secondary-lighter">{tag}</span>
              </span>
            ))}
          </div>
          <p className="text-body-5 text-foreground-tetiary shrink-0">{date}</p>
        </div>
      </div>
    </div>
  );
}
