import { cn } from '@/utils/cn';

type ChipButtonSize = 'L' | 'M' | 'S' | 'XS';

type ChipButtonProps = {
  size?: ChipButtonSize;
  selected?: boolean;
  children: React.ReactNode;
} & React.ComponentProps<'button'>;

const sizeStyles: Record<ChipButtonSize, string> = {
  L: 'px-4 py-3 text-body-1',
  M: 'px-3.5 py-2.5 text-body-2',
  S: 'p-2.5 text-body-4',
  XS: 'px-2.5 py-1 text-body-4',
};

export function ChipButton({
  size = 'L',
  selected = false,
  type = 'button',
  className,
  disabled,
  children,
  ...rest
}: ChipButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'inline-flex items-center justify-center rounded whitespace-nowrap',
        sizeStyles[size],
        disabled
          ? 'bg-background-tetiary text-foreground-tetiary cursor-not-allowed'
          : selected
            ? 'bg-background-primary text-foreground-normal-reverse cursor-pointer'
            : 'bg-background-secondary text-foreground-tetiary cursor-pointer',
        className
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
