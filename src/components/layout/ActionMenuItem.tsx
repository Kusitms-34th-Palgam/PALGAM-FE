import type { ReactNode } from 'react';
import ChevronIcon from '@/assets/icons/ChevronS.svg?react';
import { cn } from '@/utils/cn';

type ActionMenuItemProps = {
  icon: ReactNode;
  title: string;
} & React.ComponentProps<'button'>;

export function ActionMenuItem({
  icon,
  title,
  type = 'button',
  className,
  ...rest
}: ActionMenuItemProps) {
  return (
    <button
      type={type}
      className={cn(
        'bg-background-normal hover:bg-background-tetiary flex w-full items-center justify-between rounded p-3 hover:cursor-pointer',
        className
      )}
      {...rest}
    >
      <span className="flex items-center gap-1">
        <span className="text-foreground-secondary-lighter">{icon}</span>
        <span className="text-title-4 text-foreground-secondary">{title}</span>
      </span>
      <ChevronIcon className="text-foreground-secondary-lighter size-4" />
    </button>
  );
}
