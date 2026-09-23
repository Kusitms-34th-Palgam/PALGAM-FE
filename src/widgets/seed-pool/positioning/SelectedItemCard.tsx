import CircleCheckIcon from '@/assets/icons/multicolor/CircleCheckFilled.svg?react';
import { BUSINESS_DIVISION_STYLE } from '@/constants/businessDivisionStyle';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import { formatScore } from '@/utils/formatNumber';
import { SingleBadge } from '@/components/SingleBadge';

type SelectedItemCardProps = {
  title: string;
  hashtags: string[];
  score: number | null;
  /** 지정 시 제목 위에 SingleBadge를 표시하고 체크박스를 항상 노출한다 */
  businessDivision?: BusinessDivision;
  /** 지정 시 점수 텍스트를 해당 사업부 색으로 표시한다 (배지 표시 여부와 무관) */
  scoreColorDivision?: BusinessDivision;
  /** property가 없을 때만 체크박스 노출 여부를 결정한다 */
  showCheckbox?: boolean;
  checked?: boolean;
  /** 이 블록의 상세 패널이 열려 있는 상태 */
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function SelectedItemCard({
  title,
  hashtags,
  score,
  businessDivision,
  scoreColorDivision,
  showCheckbox = true,
  checked = true,
  selected = false,
  onClick,
  className,
}: SelectedItemCardProps) {
  const hasCheckbox = businessDivision ? true : showCheckbox;
  const isUnselected = !!businessDivision && !checked;
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={cn(
        'flex w-full items-center gap-3 rounded p-3 text-left hover:cursor-pointer',
        selected
          ? 'bg-background-secondary drop-shadow-[0px_3.118px_11.03px_rgba(14,15,17,0.15)]'
          : 'bg-background-normal hover:bg-background-tetiary',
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
        <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
          {businessDivision && (
            <SingleBadge
              businessDivision={businessDivision}
              size="S"
              className="h-5"
            />
          )}
          <div className="flex min-w-0 flex-col items-start gap-0.5">
            <p
              className={cn(
                'text-title-5 w-full wrap-break-word',
                selected || isUnselected
                  ? 'text-foreground-secondary'
                  : 'text-foreground-normal'
              )}
            >
              {title}
            </p>
            <div
              className={cn(
                'text-body-5 flex flex-wrap items-center gap-1',
                isUnselected
                  ? 'text-foreground-tetiary'
                  : 'text-foreground-secondary-lighter'
              )}
            >
              {hashtags.map((tag, index) => (
                <span key={`${index}-${tag}`} className="whitespace-nowrap">
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>
        <p
          className={cn(
            'text-title-3 ml-2 shrink-0',
            scoreColorDivision
              ? BUSINESS_DIVISION_STYLE[scoreColorDivision].text
              : 'text-foreground-primary'
          )}
        >
          {score != null ? formatScore(Math.floor(score), 0) : '미산출'}
        </p>
      </div>
    </Wrapper>
  );
}
