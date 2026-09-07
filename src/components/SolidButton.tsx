import AddPlusIcon from '@/assets/icons/AddPlus.svg?react';
import ChevronRightIcon from '@/assets/icons/ChevronRight.svg?react';
import { cn } from '@/utils/cn';

type SolidButtonVariant = 'primary' | 'secondary' | 'tertiary';
type SolidButtonSize = 'L' | 'M' | 'S';

type SolidButtonProps = {
  variant?: SolidButtonVariant;
  size?: SolidButtonSize;
  selected?: boolean;
  leftIcon?: boolean | React.ReactNode;
  rightIcon?: boolean;
} & React.ComponentProps<'button'>;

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
    'bg-background-secondary-darker text-foreground-secondary border border-transparent',
  tertiary:
    'bg-background-normal text-foreground-secondary border border-border-secondary',
};

const hoverStyles: Record<SolidButtonVariant, string> = {
  primary:
    'hover:bg-background-primary-darker hover:text-foreground-quanternary',
  secondary: 'hover:bg-background-tetiary',
  tertiary: 'hover:bg-background-secondary',
};

const selectedStyles: Record<SolidButtonVariant, string> = {
  primary:
    'bg-background-primary-strong text-foreground-quanternary border border-transparent',
  secondary:
    'bg-background-tetiary-darker text-foreground-secondary border border-transparent',
  tertiary:
    'bg-background-tetiary text-foreground-secondary border border-border-tetiary',
};

const disabledStyles =
  'bg-background-tetiary-darker text-foreground-normal-reverse border border-transparent cursor-not-allowed';

export function SolidButton({
  variant = 'primary',
  size = 'L',
  selected = false,
  leftIcon = true,
  rightIcon = true,
  type = 'button',
  className,
  children,
  disabled,
  ...rest
}: SolidButtonProps) {
  return (
    <button
      type={type}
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
            'flex shrink-0 items-center justify-center',
            iconBoxStyles[size]
          )}
        >
          {leftIcon === true ? (
            <AddPlusIcon aria-hidden="true" className="size-full" />
          ) : (
            leftIcon
          )}
        </span>
      )}
      {children}
      {rightIcon && (
        <ChevronRightIcon
          aria-hidden="true"
          className={cn('shrink-0', iconBoxStyles[size])}
        />
      )}
    </button>
  );
}
