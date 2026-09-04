import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type SolidButtonVariant = 'primary' | 'secondary' | 'tertiary';
type SolidButtonSize = 'L' | 'M' | 'S';

type SolidButtonProps = {
  variant?: SolidButtonVariant;
  size?: SolidButtonSize;
  selected?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
} & Omit<React.ComponentProps<'button'>, 'className'>;

const sizeStyles: Record<SolidButtonSize, string> = {
  L: 'h-16 min-w-[98px] gap-1 rounded-lg px-6 text-body-1',
  M: 'h-12 min-w-[78px] gap-0.5 rounded-md px-4 text-body-2',
  S: 'h-8 min-w-[60px] gap-0.5 rounded px-2.5 text-body-3',
};

const iconBoxStyles: Record<SolidButtonSize, string> = {
  L: 'size-6',
  M: 'size-5',
  S: 'size-4',
};

// 모든 variant·state가 1px border를 가져 박스 크기를 일정하게 유지 (색 없는 곳은 transparent)
const baseStyles: Record<SolidButtonVariant, string> = {
  primary:
    'bg-background-primary text-foreground-normal-reverse border border-transparent',
  secondary:
    'bg-background-secondary text-foreground-normal border border-transparent',
  tertiary:
    'bg-background-normal text-foreground-normal border border-gray-200',
};

const hoverStyles: Record<SolidButtonVariant, string> = {
  primary:
    'hover:bg-background-primary-darker hover:text-foreground-quanternary',
  secondary: 'hover:bg-background-secondary-darker',
  tertiary: 'hover:bg-background-secondary',
};

const selectedStyles: Record<SolidButtonVariant, string> = {
  primary:
    'bg-background-primary-strong text-foreground-quanternary border border-transparent',
  secondary:
    'bg-background-tetiary-darker text-foreground-normal border border-transparent',
  tertiary:
    'bg-background-tetiary text-foreground-normal border border-gray-300',
};

const disabledStyles =
  'bg-background-tetiary-darker text-foreground-normal-reverse border border-transparent cursor-not-allowed';

export function SolidButton({
  variant = 'primary',
  size = 'L',
  selected = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...rest
}: SolidButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap',
        sizeStyles[size],
        disabled
          ? disabledStyles
          : selected
            ? selectedStyles[variant]
            : cn('cursor-pointer', baseStyles[variant], hoverStyles[variant]),
        className
      )}
      {...rest}
    >
      {leftIcon && (
        <span
          className={cn(
            'block shrink-0 [&>svg]:block [&>svg]:size-full',
            iconBoxStyles[size]
          )}
        >
          {leftIcon}
        </span>
      )}
      {children}
      {rightIcon && (
        <span
          className={cn(
            'block shrink-0 [&>svg]:block [&>svg]:size-full',
            iconBoxStyles[size]
          )}
        >
          {rightIcon}
        </span>
      )}
    </button>
  );
}
