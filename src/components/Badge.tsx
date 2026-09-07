import { cn } from '@/utils/cn';

type BadgeSize = 'M' | 'S';
type BadgeTone = 'Light' | 'Strong';
type BadgeColor = 'Dark' | 'Red';

type BadgeProps = {
  size?: BadgeSize;
  tone?: BadgeTone;
  color?: BadgeColor;
  className?: string;
  children?: React.ReactNode;
};

const sizeStyles: Record<BadgeSize, string> = {
  M: 'h-8 text-body-1',
  S: 'h-6 text-body-4',
};

const backgroundStyles: Record<BadgeTone, Record<BadgeColor, string>> = {
  Light: {
    Dark: 'bg-background-tetiary',
    Red: 'bg-background-primary-lighter',
  },
  Strong: {
    Dark: 'bg-background-normal-inverse',
    Red: 'bg-background-primary-darker',
  },
};

const textStyles: Record<BadgeTone, Record<BadgeColor, string>> = {
  Light: {
    Dark: 'text-foreground-secondary',
    Red: 'text-foreground-primary',
  },
  Strong: {
    Dark: 'text-foreground-normal-reverse',
    Red: 'text-foreground-normal-reverse',
  },
};

export function Badge({
  size = 'M',
  tone = 'Strong',
  color = 'Red',
  className,
  children,
}: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded px-2 whitespace-nowrap',
        sizeStyles[size],
        backgroundStyles[tone][color],
        textStyles[tone][color],
        className
      )}
    >
      {children}
    </span>
  );
}
