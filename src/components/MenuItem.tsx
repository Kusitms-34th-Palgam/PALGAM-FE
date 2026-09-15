import { cn } from '@/utils/cn';

type MenuItemProps = {
  label: string;
  indicatorClassName?: string;
  selected?: boolean;
  indicator?: boolean;
  className?: string;
} & React.ComponentProps<'button'>;

export function MenuItem({
  label,
  indicatorClassName,
  selected = false,
  indicator = true,
  type = 'button',
  className,
  ...rest
}: MenuItemProps) {
  return (
    <button
      type={type}
      className={cn(
        'flex h-[42px] w-[120px] items-center justify-center gap-2 rounded py-1.5',
        selected
          ? 'bg-background-secondary-darker'
          : 'bg-background-normal hover:bg-background-secondary',
        className
      )}
      {...rest}
    >
      {indicator && (
        <span
          className={cn('size-1.5 shrink-0 rounded-full', indicatorClassName)}
        />
      )}
      <p className="text-body-2 text-foreground-normal whitespace-nowrap">
        {label}
      </p>
    </button>
  );
}
