import AddPlus from '@/assets/icons/AddPlus.svg?react';
import { cn } from '@/utils/cn';

type BadgeNumberColor = 'Red' | 'Neutral';

type BadgeNumberProps = {
  number: number;
  color?: BadgeNumberColor;
  length?: number;
  className?: string;
};

const backgroundStyles: Record<BadgeNumberColor, string> = {
  Red: 'bg-background-primary',
  Neutral: 'bg-background-tetiary',
};

const textStyles: Record<BadgeNumberColor, string> = {
  Red: 'text-foreground-normal-reverse',
  Neutral: 'text-foreground-normal',
};

export function BadgeNumber({
  number,
  color = 'Red',
  length = 3,
  className,
}: BadgeNumberProps) {
  const max = 10 ** length - 1;
  const isOverflow = number > max;
  const displayText = isOverflow ? '9'.repeat(length) : String(number);
  const isSingleDigit = displayText.length === 1;

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center gap-0.5 rounded-full px-2 py-0.5',
        isSingleDigit ? 'w-[26px]' : 'min-w-[26px]',
        backgroundStyles[color],
        className
      )}
    >
      {isOverflow && (
        <AddPlus className={cn('size-3.5 shrink-0', textStyles[color])} />
      )}
      <p
        className={cn(
          'text-body-4 text-center leading-[1.5] whitespace-nowrap',
          textStyles[color]
        )}
      >
        {displayText}
      </p>
    </span>
  );
}
