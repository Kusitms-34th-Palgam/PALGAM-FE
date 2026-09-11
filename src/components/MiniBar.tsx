import { cn } from '@/utils/cn';

type MiniBarColor = 'Red' | 'Dark';

type MiniBarProps = {
  value: number;
  color?: MiniBarColor;
  className?: string;
};

const fillStyles: Record<MiniBarColor, string> = {
  Red: 'bg-foreground-primary',
  Dark: 'bg-foreground-normal',
};

export function MiniBar({ value, color = 'Red', className }: MiniBarProps) {
  const width = Number.isFinite(value) ? Math.min(100, Math.max(0, value)) : 0;

  return (
    <div
      className={cn(
        'bg-background-secondary h-1.5 w-full overflow-hidden rounded-xs',
        className
      )}
    >
      <div
        className={cn('h-full rounded-xs', fillStyles[color])}
        style={{ width: `${width}%` }}
      />
    </div>
  );
}
