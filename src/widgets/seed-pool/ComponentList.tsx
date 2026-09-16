import { Checkbox } from '@/components/Checkbox';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import { SingleBadge } from '@/components/SingleBadge';

type ComponentListProps = {
  property: SeedPoolProperty;
  title: string;
  score: number;
  hashtags: string[];
  date: string;
  select?: boolean;
  checked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  /** select 모드가 아닐 때 항목 클릭 시 호출 — 상세 사이드바를 연다 */
  onClick?: () => void;
  className?: string;
};

export function ComponentList({
  property,
  title,
  score,
  hashtags,
  date,
  select = false,
  checked = false,
  onCheckedChange,
  onClick,
  className,
}: ComponentListProps) {
  return (
    <div
      onClick={select ? () => onCheckedChange?.(!checked) : onClick}
      className={cn(
        'border-border-secondary flex w-full items-center gap-4 border-b px-5 py-3.5',
        'hover:bg-background-secondary active:bg-background-secondary-darker',
        select && checked ? 'bg-background-secondary' : 'bg-background-normal',
        (select || onClick) && 'cursor-pointer',
        className
      )}
    >
      {select && (
        <div onClick={(e) => e.stopPropagation()} className="shrink-0">
          <Checkbox checked={checked} onChange={onCheckedChange} />
        </div>
      )}
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <div className="flex w-full items-center justify-between">
          <SingleBadge property={property} size="S" />
          <span className="text-body-6 text-foreground-tetiary">{date}</span>
        </div>
        <div className="flex w-full flex-col gap-1">
          <div className="flex items-center gap-2">
            <p className="text-title-3 text-foreground-normal min-w-0 truncate">
              {title}
            </p>
            <span className="text-title-5 text-foreground-primary shrink-0">
              {score}점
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
    </div>
  );
}
