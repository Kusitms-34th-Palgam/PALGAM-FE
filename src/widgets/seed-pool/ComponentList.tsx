import { Checkbox } from '@/components/Checkbox';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import { formatScore } from '@/utils/formatNumber';
import { SingleBadge } from '@/components/SingleBadge';

type ComponentListProps = {
  businessDivision: BusinessDivision;
  title: string;
  score: number | null;
  hashtags: string[];
  date: string;
  select?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** 상세 패널에 표시 중인 항목 (Block.tsx의 selected와 같은 개념) */
  selected?: boolean;
  /** select 모드가 아닐 때 항목 클릭 시 호출 — 상세 사이드바를 연다 */
  onClick?: () => void;
  onMouseEnter?: () => void;
  className?: string;
};

export function ComponentList({
  businessDivision,
  title,
  score,
  hashtags,
  date,
  select = false,
  checked = false,
  onCheckedChange,
  selected = false,
  onClick,
  onMouseEnter,
  className,
}: ComponentListProps) {
  const rowClassName = cn(
    'border-border-secondary flex w-full items-center gap-4 border-b px-5 py-3.5',
    'hover:bg-background-secondary active:bg-background-secondary-darker',
    (select && checked) || selected
      ? 'bg-background-secondary'
      : 'bg-background-normal',
    (select || onClick) && 'cursor-pointer',
    className
  );

  const rowContent = (
    <>
      {select && (
        <div onClick={(e) => e.stopPropagation()} className="shrink-0">
          <Checkbox checked={checked} onChange={onCheckedChange} />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex w-full items-center justify-between">
          <SingleBadge businessDivision={businessDivision} size="S" />
          <span className="text-body-5 text-foreground-tetiary">{date}</span>
        </div>
        <div className="flex w-full flex-col gap-1">
          <div className="flex items-center gap-2">
            <p className="text-title-3 text-foreground-normal min-w-0 truncate">
              {title}
            </p>
            <span className="text-title-5 text-foreground-primary shrink-0">
              {score != null ? formatScore(Math.floor(score), 0) : '미산출'}
            </span>
          </div>
          <div className="text-body-5 flex min-w-0 items-center gap-2 truncate">
            {hashtags.map((tag, index) => (
              <span key={`${index}-${tag}`} className="flex items-center">
                <span className="text-foreground-tetiary">#</span>
                <span className="text-foreground-secondary-lighter">{tag}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );

  if (select) {
    return (
      <div onClick={() => onCheckedChange?.(!checked)} className={rowClassName}>
        {rowContent}
      </div>
    );
  }

  // select 모드가 아닐 때 행 전체가 상세 패널을 여는 유일한 트리거라 키보드로도 조작 가능해야 한다 —
  // div+onClick 대신 네이티브 button을 써서 포커스·Enter/Space 처리를 브라우저에 맡긴다
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        onMouseEnter={onMouseEnter}
        className={cn(rowClassName, 'text-left')}
      >
        {rowContent}
      </button>
    );
  }

  return <div className={rowClassName}>{rowContent}</div>;
}
