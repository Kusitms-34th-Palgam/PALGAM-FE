import ChevronDownSIcon from '@/assets/icons/ChevronDownS.svg?react';
import ChevronUpSIcon from '@/assets/icons/ChevronUpS.svg?react';
import { Checkbox } from '@/components/Checkbox';
import { cn } from '@/utils/cn';

type FilterItemProps = {
  size?: 'M' | 'S';
  selected?: boolean;
  text: string;
  count?: number;
  /** size='M'일 때만 의미 있음: 하위 Size=S 목록 펼침 여부 */
  expanded?: boolean;
  onSelectedChange?: (selected: boolean) => void;
  /** size='M'일 때만 의미 있음: 하위 Size=S 목록 펼침·접힘 토글 */
  onExpandedChange?: (expanded: boolean) => void;
  className?: string;
};

export function FilterItem({
  size = 'M',
  selected = false,
  text,
  count,
  expanded = false,
  onSelectedChange,
  onExpandedChange,
  className,
}: FilterItemProps) {
  const isM = size === 'M';

  return (
    <div
      className={cn(
        'flex w-full items-center gap-2 rounded px-2 py-3',
        selected
          ? 'bg-background-secondary'
          : 'bg-background-normal hover:bg-background-secondary',
        className
      )}
    >
      <Checkbox
        size={isM ? 'M' : 'S'}
        checked={selected}
        onChange={onSelectedChange}
        className="shrink-0"
      />
      <div
        onClick={() =>
          isM ? onExpandedChange?.(!expanded) : onSelectedChange?.(!selected)
        }
        className="flex min-w-0 flex-1 cursor-pointer items-center justify-between gap-2"
      >
        <p
          className={cn(
            'truncate',
            isM
              ? 'text-title-5 text-foreground-normal'
              : selected
                ? 'text-title-6 text-foreground-secondary'
                : 'text-body-4 text-foreground-secondary'
          )}
        >
          {text}
        </p>
        {isM ? (
          expanded ? (
            <ChevronUpSIcon
              aria-hidden="true"
              className="text-foreground-secondary-lighter size-4 shrink-0"
            />
          ) : (
            <ChevronDownSIcon
              aria-hidden="true"
              className="text-foreground-secondary-lighter size-4 shrink-0"
            />
          )
        ) : (
          count !== undefined && (
            <span
              className={cn(
                'text-caption-1 flex h-[17px] shrink-0 items-center justify-center rounded px-2',
                selected
                  ? 'bg-background-secondary-inverse text-foreground-normal-reverse'
                  : 'bg-background-tetiary text-foreground-secondary-lighter'
              )}
            >
              +{count}
            </span>
          )
        )}
      </div>
    </div>
  );
}
