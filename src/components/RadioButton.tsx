import { cn } from '@/utils/cn';

type RadioButtonProps = {
  size?: 'M' | 'S';
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  className?: string;
};

export function RadioButton({
  size = 'M',
  checked = false,
  disabled = false,
  onChange,
  className,
}: RadioButtonProps) {
  const isS = size === 'S';

  return (
    <label
      className={cn(
        'has-[:focus-visible]:ring-border-primary inline-flex items-center justify-center rounded-full has-[:focus-visible]:ring-2',
        isS ? 'size-5' : 'size-6',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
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
      <input
        type="radio"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only"
      />
      {checked && (
        <div
          className={cn(
            'rounded-full',
            isS ? 'size-2.5' : 'size-3',
            disabled ? 'bg-foreground-tetiary-lighter' : 'bg-foreground-primary'
          )}
        />
      )}
    </label>
  );
}
