import { cn } from '@/utils/cn';

type PagenationItemProps = {
  page: number;
  active?: boolean;
  onClick?: () => void;
  className?: string;
};

export function PagenationItem({
  page,
  active = false,
  onClick,
  className,
}: PagenationItemProps) {
  return (
    <button
      type="button"
      aria-current={active ? 'page' : undefined}
      onClick={onClick}
      className={cn(
        'flex cursor-pointer items-center justify-center rounded p-2.5',
        active
          ? 'bg-background-primary-lighter'
          : 'hover:bg-background-tetiary',
        className
      )}
    >
      <span
        className={cn(
          'text-body-2 flex size-5 items-center justify-center',
          active ? 'text-foreground-primary' : 'text-foreground-normal'
        )}
      >
        {page}
      </span>
    </button>
  );
}
