import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TextButtonVariant = 'primary' | 'secondary';
type TextButtonSize = 'L' | 'M' | 'S';

type TextButtonProps = {
  variant?: TextButtonVariant;
  size?: TextButtonSize;
  selected?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  className?: string;
} & Omit<React.ComponentProps<'button'>, 'className'>;

const sizeStyles: Record<TextButtonSize, string> = {
  L: 'h-10 gap-1 rounded-md px-0.5 text-body-1',
  M: 'h-8 gap-0.5 rounded px-0.5 text-body-2',
  S: 'h-5 gap-0.5 rounded px-0.5 text-body-3',
};

const iconBoxStyles: Record<TextButtonSize, string> = {
  L: 'size-6',
  M: 'size-5',
  S: 'size-4',
};

const defaultStyles: Record<TextButtonVariant, string> = {
  primary: 'text-foreground-primary',
  secondary: 'text-foreground-normal',
};

const hoverStyles: Record<TextButtonVariant, string> = {
  primary: 'hover:bg-background-secondary',
  secondary: 'hover:bg-gray-100',
};

const selectedStyles: Record<TextButtonVariant, string> = {
  primary: 'bg-background-primary-lighter text-foreground-primary-darker',
  secondary: 'bg-gray-300 text-gray-900',
};

const disabledStyles: Record<TextButtonVariant, string> = {
  primary: 'bg-background-normal text-foreground-tetiary cursor-not-allowed',
  secondary: 'bg-gray-000 text-gray-500 cursor-not-allowed',
};

export function TextButton({
  variant = 'primary',
  size = 'L',
  selected = false,
  leftIcon,
  rightIcon,
  className,
  children,
  disabled,
  ...rest
}: TextButtonProps) {
  return (
    <button
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center whitespace-nowrap',
        sizeStyles[size],
        disabled
          ? disabledStyles[variant]
          : selected
            ? selectedStyles[variant]
            : cn(
                'cursor-pointer',
                defaultStyles[variant],
                hoverStyles[variant]
              ),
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
