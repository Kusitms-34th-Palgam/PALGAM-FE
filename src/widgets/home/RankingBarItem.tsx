import { BarItem, type BarItemProps } from '@/components/BarItem';
import { cn } from '@/utils/cn';

type RankingBarItemProps = {
  rank: number;
  label: string;
  barItemProps: Omit<BarItemProps, 'className'>;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function RankingBarItem({
  rank,
  label,
  barItemProps,
  selected = false,
  onClick,
  className,
}: RankingBarItemProps) {
  const Wrapper = onClick ? 'button' : 'div';

  return (
    <Wrapper
      {...(onClick ? { type: 'button' as const, onClick } : {})}
      className={cn(
        'group flex w-full items-center gap-2.5 rounded px-4 py-2 text-left',
        selected
          ? 'bg-background-tetiary'
          : 'hover:bg-background-secondary-darker',
        className
      )}
    >
      <div className="flex shrink-0 items-center gap-3">
        <p className="text-title-3 text-foreground-secondary">{rank}</p>
        <p className="text-body-4 text-foreground-secondary">{label}</p>
      </div>
      <BarItem {...barItemProps} className="min-w-0 flex-1" />
    </Wrapper>
  );
}
