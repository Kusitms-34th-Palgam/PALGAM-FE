import ArrowDownLIcon from '@/assets/icons/ArrowDownL.svg?react';
import ArrowDownMIcon from '@/assets/icons/ArrowDownM.svg?react';
import ArrowUpLIcon from '@/assets/icons/ArrowUpL.svg?react';
import ArrowUpMIcon from '@/assets/icons/ArrowUpM.svg?react';
import MinusIcon from '@/assets/icons/Minus.svg?react';
import { cn } from '@/utils/cn';

type RankChangeSize = 'L' | 'M';
type RankChangeDirection = 'up' | 'down' | 'none';

type RankChangeProps = {
  size?: RankChangeSize;
  direction?: RankChangeDirection;
  count: number;
  className?: string;
};

const textSizeStyles: Record<RankChangeSize, string> = {
  M: 'text-body-3',
  L: 'text-body-1',
};

const arrowSizeStyles: Record<RankChangeSize, string> = {
  M: 'size-5',
  L: 'size-6',
};

const noneBoxSizeStyles: Record<RankChangeSize, string> = {
  M: 'h-[23px] w-[29px]',
  L: 'h-6 w-[35px]',
};

const arrowIcons: Record<
  'up' | 'down',
  Record<RankChangeSize, React.ComponentType<React.SVGProps<SVGSVGElement>>>
> = {
  up: { M: ArrowUpMIcon, L: ArrowUpLIcon },
  down: { M: ArrowDownMIcon, L: ArrowDownLIcon },
};

const arrowColorStyles: Record<'up' | 'down', string> = {
  up: 'text-foreground-green',
  down: 'text-foreground-primary',
};

export function RankChange({
  size = 'M',
  direction = 'up',
  count,
  className,
}: RankChangeProps) {
  if (direction === 'none') {
    return (
      <div
        className={cn(
          'flex items-center justify-center px-1.5 py-0.5',
          noneBoxSizeStyles[size],
          className
        )}
      >
        <MinusIcon
          aria-hidden="true"
          className="text-border-quanternary h-[1.5px] w-[9.5px]"
        />
      </div>
    );
  }

  const ArrowIcon = arrowIcons[direction][size];

  return (
    <div className={cn('flex items-center', className)}>
      <p className={cn(textSizeStyles[size], 'text-foreground-secondary')}>
        {count}
      </p>
      <ArrowIcon
        aria-hidden="true"
        className={cn(arrowSizeStyles[size], arrowColorStyles[direction])}
      />
    </div>
  );
}
