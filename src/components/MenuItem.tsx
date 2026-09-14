import { SEED_POOL_PROPERTY_STYLE } from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';

type MenuItemProps = {
  property: SeedPoolProperty;
  selected?: boolean;
  indicator?: boolean;
  className?: string;
} & React.ComponentProps<'button'>;

export function MenuItem({
  property,
  selected = false,
  indicator = true,
  type = 'button',
  className,
  ...rest
}: MenuItemProps) {
  const style = SEED_POOL_PROPERTY_STYLE[property];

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
        <span className={cn('size-1.5 shrink-0 rounded-full', style.base)} />
      )}
      <p className="text-body-2 text-foreground-normal whitespace-nowrap">
        {property}
      </p>
    </button>
  );
}
