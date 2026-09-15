import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type MyProfilePopoverSubMenuProps = {
  children: ReactNode;
  className?: string;
};

export function MyProfilePopoverSubMenu({
  children,
  className,
}: MyProfilePopoverSubMenuProps) {
  return (
    <div
      className={cn(
        'bg-background-normal border-background-secondary flex w-[238px] flex-col items-start gap-2 rounded border p-4 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        className
      )}
    >
      {children}
    </div>
  );
}
