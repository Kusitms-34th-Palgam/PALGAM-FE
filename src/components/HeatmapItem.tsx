import { cn } from '@/utils/cn';

type HeatmapItemLevel = 1 | 2 | 3 | 4 | 5;

type HeatmapItemProps = {
  number: number;
  level: HeatmapItemLevel;
  className?: string;
};

const backgroundStyles: Record<HeatmapItemLevel, string> = {
  1: 'bg-foreground-quanternary',
  2: 'bg-foreground-tetiary-lighter',
  3: 'bg-foreground-tetiary',
  4: 'bg-foreground-secondary-lighter',
  5: 'bg-foreground-secondary',
};

const textStyles: Record<HeatmapItemLevel, string> = {
  1: 'text-foreground-secondary',
  2: 'text-foreground-secondary',
  3: 'text-foreground-normal-reverse',
  4: 'text-foreground-normal-reverse',
  5: 'text-foreground-normal-reverse',
};

export function HeatmapItem({ number, level, className }: HeatmapItemProps) {
  return (
    <div
      className={cn(
        'flex h-[42px] w-18 items-center justify-center rounded-[5px]',
        backgroundStyles[level],
        className
      )}
    >
      <p className={cn('text-body-3 text-center', textStyles[level])}>
        {number}
      </p>
    </div>
  );
}
