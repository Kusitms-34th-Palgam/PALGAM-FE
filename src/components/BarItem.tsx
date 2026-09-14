import { cn } from '@/utils/cn';

type BarItemRank = 'Top' | 'Default';

export type BarItemProps = {
  value: number;
  maxValue: number;
  rank?: BarItemRank;
  className?: string;
};

const fillStyles: Record<BarItemRank, string> = {
  Top: 'bg-background-primary group-hover:bg-background-primary-darker',
  Default: 'bg-background-tetiary-darker',
};

export function BarItem({
  value,
  maxValue,
  rank = 'Default',
  className,
}: BarItemProps) {
  const percentage =
    maxValue > 0 ? Math.min(100, Math.max(0, (value / maxValue) * 100)) : 0;

  return (
    <div
      className={cn(
        'bg-background-secondary-darker h-5 w-full rounded-full',
        className
      )}
    >
      <div
        className={cn(
          'flex h-full items-center rounded-full pl-2.5',
          fillStyles[rank]
        )}
        style={{ width: `${percentage}%` }}
      >
        <p className="text-body-4 text-foreground-normal-reverse whitespace-nowrap">
          {value}
        </p>
      </div>
    </div>
  );
}
