import CircleCheckIcon from '@/assets/icons/multicolor/CircleCheckFilled.svg?react';
import { SEED_POOL_PROPERTY_STYLE } from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import { SingleBadge } from '@/components/SingleBadge';

type SelectedItemCardProps = {
  title: string;
  hashtags: string[];
  score: number;
  /** 지정 시 제목 위에 SingleBadge를 표시하고 체크박스를 항상 노출한다 */
  property?: SeedPoolProperty;
  /** 지정 시 점수 텍스트를 해당 사업부 색으로 표시한다 (배지 표시 여부와 무관) */
  scoreColorProperty?: SeedPoolProperty;
  /** property가 없을 때만 체크박스 노출 여부를 결정한다 */
  showCheckbox?: boolean;
  checked?: boolean;
  onClick?: () => void;
  className?: string;
};

export function SelectedItemCard({
  title,
  hashtags,
  score,
  property,
  scoreColorProperty,
  showCheckbox = true,
  checked = true,
  onClick,
  className,
}: SelectedItemCardProps) {
  const hasCheckbox = property ? true : showCheckbox;
  const isUnselected = !!property && !checked;
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={cn(
        'bg-background-normal hover:bg-background-tetiary flex w-full items-center gap-3 rounded p-3 text-left hover:cursor-pointer',
        className
      )}
    >
      {hasCheckbox && (
        <CircleCheckIcon
          aria-hidden="true"
          className={cn(
            'size-5 shrink-0',
            checked ? 'text-foreground-primary' : 'text-foreground-tetiary'
          )}
        />
      )}
      <div className="flex min-w-0 flex-1 items-center justify-between">
        <div className="flex min-w-0 flex-col items-start gap-1">
          {property && (
            <SingleBadge property={property} size="S" className="h-5" />
          )}
          <div className="flex min-w-0 flex-col items-start gap-0.5">
            <p
              className={cn(
                'text-title-5 w-full truncate',
                isUnselected
                  ? 'text-foreground-secondary'
                  : 'text-foreground-normal'
              )}
            >
              {title}
            </p>
            <div
              className={cn(
                'text-body-5 flex items-center gap-1',
                isUnselected
                  ? 'text-foreground-tetiary'
                  : 'text-foreground-secondary-lighter'
              )}
            >
              {hashtags.map((tag, index) => (
                <span key={`${index}-${tag}`}>#{tag}</span>
              ))}
            </div>
          </div>
        </div>
        <p
          className={cn(
            'text-title-3 shrink-0',
            scoreColorProperty
              ? SEED_POOL_PROPERTY_STYLE[scoreColorProperty].text
              : 'text-foreground-primary'
          )}
        >
          {score}점
        </p>
      </div>
    </Wrapper>
  );
}
