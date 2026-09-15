import CheckLIcon from '@/assets/icons/CheckL.svg?react';
import { cn } from '@/utils/cn';

type OptionItemProps = {
  text: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function OptionItem({
  text,
  selected = false,
  onClick,
  className,
}: OptionItemProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'flex w-full items-center justify-between px-3 py-2 hover:cursor-pointer',
        selected
          ? 'bg-background-secondary rounded'
          : 'hover:bg-background-tetiary hover:rounded',
        className
      )}
    >
      <p
        className={cn(
          'min-w-0 flex-1 truncate text-left',
          selected
            ? 'text-title-5 text-foreground-primary'
            : 'text-body-4 text-foreground-secondary'
        )}
      >
        {text}
      </p>
      <CheckLIcon
        aria-hidden="true"
        className={cn(
          'size-6 shrink-0',
          selected
            ? 'text-foreground-primary'
            : 'text-foreground-tetiary-lighter'
        )}
      />
    </button>
  );
}
