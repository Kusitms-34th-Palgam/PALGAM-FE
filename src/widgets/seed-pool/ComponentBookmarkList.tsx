import { Badge } from '@/components/Badge';
import { IconButton } from '@/components/IconButton';
import { SingleBadge } from '@/components/SingleBadge';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';

export type ComponentBookmarkListProps = {
  businessDivision: BusinessDivision;
  title: string;
  hashtags: string[];
  badgeText: string;
  technology: string;
  product: string;
  bookmarked?: boolean;
  onBookmarkClick?: () => void;
  className?: string;
};

export function ComponentBookmarkList({
  businessDivision,
  title,
  hashtags,
  badgeText,
  technology,
  product,
  bookmarked = true,
  onBookmarkClick,
  className,
}: ComponentBookmarkListProps) {
  return (
    <div
      className={cn(
        'border-border-secondary flex w-full flex-col items-start gap-2.5 border-b px-3 pt-3.5 pb-5',
        'hover:bg-background-secondary hover:rounded-lg',
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-2">
        <div className="flex w-full items-center justify-between">
          <SingleBadge
            businessDivision={businessDivision}
            size="S"
            tone="Strong"
          />
          <IconButton
            selected={bookmarked}
            onClick={onBookmarkClick}
            disabled={!onBookmarkClick}
            aria-label={bookmarked ? '북마크 해제' : '북마크 추가'}
            aria-pressed={bookmarked}
          />
        </div>
        <div className="flex w-full flex-col items-start gap-1">
          <p className="text-title-4 text-foreground-normal w-full">{title}</p>
          <div className="text-body-4 text-foreground-secondary-lighter flex min-w-0 items-center gap-2 overflow-hidden whitespace-nowrap">
            {hashtags.map((hashtag, index) => (
              <span
                key={`${index}-${hashtag}`}
                className="inline-flex items-center"
              >
                <span className="text-foreground-tetiary">#</span>
                {hashtag}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="bg-background-secondary flex w-full flex-col items-start gap-2 rounded-lg p-3">
        <div className="flex w-full items-center justify-between">
          <p className="text-body-4 text-foreground-tetiary flex-1">
            LG Connection
          </p>
          <Badge size="S">{badgeText}</Badge>
        </div>
        <div className="flex w-full flex-col items-start gap-1">
          <div className="flex w-full items-center gap-3">
            <p className="text-body-4 text-foreground-tetiary shrink-0 whitespace-nowrap">
              보유 기술
            </p>
            <p className="text-body-4 text-foreground-secondary min-w-0 flex-1">
              {technology}
            </p>
          </div>
          <div className="flex w-full items-center gap-3">
            <p className="text-body-4 text-foreground-tetiary shrink-0 whitespace-nowrap">
              보유 제품
            </p>
            <p className="text-body-4 text-foreground-secondary min-w-0 flex-1">
              {product}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
