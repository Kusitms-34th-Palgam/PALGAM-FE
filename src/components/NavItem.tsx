import type { ComponentProps, ReactNode } from 'react';
import { Link } from '@tanstack/react-router';
import { BadgeDot } from '@/components/BadgeDot';
import { cn } from '@/utils/cn';

type NavItemProps = {
  to: ComponentProps<typeof Link>['to'];
  icon: ReactNode;
  badgeDot?: boolean;
  ariaLabel: string;
  className?: string;
};

export function NavItem({
  to,
  icon,
  badgeDot = false,
  ariaLabel,
  className,
}: NavItemProps) {
  return (
    <Link
      to={to}
      aria-label={ariaLabel}
      activeOptions={{ exact: to === '/' }}
      activeProps={{
        className: 'bg-background-secondary text-foreground-primary',
        'aria-current': 'page',
      }}
      className={cn(
        'relative flex size-12 items-center justify-center rounded',
        'hover:bg-background-secondary',
        className
      )}
    >
      {icon}
      {badgeDot && <BadgeDot className="absolute top-1.5 right-1.5" />}
    </Link>
  );
}
