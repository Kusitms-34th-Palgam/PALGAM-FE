import BookmarkIcon from '@/assets/icons/BookmarkL.svg?react';
import { cn } from '@/utils/cn';

type IconButtonProps = {
  selected?: boolean;
} & React.ComponentProps<'button'>;

export function IconButton({
  selected = false,
  type = 'button',
  className,
  disabled,
  ...rest
}: IconButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex size-6 items-center justify-center',
        selected
          ? 'text-foreground-primary'
          : 'text-foreground-tetiary hover:text-foreground-tetiary-lighter',
        className
      )}
      {...rest}
    >
      <BookmarkIcon
        className={cn(
          'size-full',
          selected ? '[&_path]:fill-current' : 'hover:[&_path]:fill-current'
        )}
      />
    </button>
  );
}
