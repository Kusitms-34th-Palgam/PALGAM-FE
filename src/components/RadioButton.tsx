import { cn } from '@/utils/cn';

type RadioButtonProps = {
  size?: 'M' | 'S';
  checked?: boolean;
  disabled?: boolean;
  className?: string;
};

export function RadioButton({
  size = 'M',
  checked = false,
  disabled = false,
  className,
}: RadioButtonProps) {
  const isS = size === 'S';

  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full',
        isS ? 'size-5' : 'size-6',
        disabled
          ? 'bg-background-secondary-darker border-border-quanternary border'
          : checked
            ? cn(
                'bg-background-normal border-border-primary',
                isS ? 'border-[1.4px]' : 'border-[1.6px]'
              )
            : 'bg-background-normal border-border-tetiary border',
        className
      )}
    >
      {checked && (
        <div
          className={cn(
            'rounded-full',
            isS ? 'size-2.5' : 'size-3',
            disabled ? 'bg-foreground-tetiary-lighter' : 'bg-foreground-primary'
          )}
        />
      )}
    </div>
  );
}
