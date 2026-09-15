import { Checkbox } from '@/components/Checkbox';
import { cn } from '@/utils/cn';

type FilterItemProps = {
  size?: 'M' | 'S';
  selected?: boolean;
  text: string;
  count?: number;
  onSelectedChange?: (selected: boolean) => void;
  className?: string;
};

export function FilterItem({
  size = 'M',
  selected = false,
  text,
  count,
  onSelectedChange,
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
        label={text}
        className="shrink-0"
      />
      <div
        onClick={() => onSelectedChange?.(!selected)}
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
        {count !== undefined && (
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
        )}
      </div>
    </div>
  );
}
