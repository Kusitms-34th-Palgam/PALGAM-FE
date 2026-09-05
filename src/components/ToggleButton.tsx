import { cn } from '@/utils/cn';

type ToggleButtonSize = 'L' | 'S';

type ToggleButtonProps = {
  size?: ToggleButtonSize;
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  label?: string;
  className?: string;
};

export function ToggleButton({
  size = 'L',
  checked = false,
  onChange,
  label,
  className,
}: ToggleButtonProps) {
  const isS = size === 'S';

  return (
    <label
      className={cn('inline-flex cursor-pointer items-center gap-2', className)}
    >
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only"
      />
      <span
        className={cn(
          'inline-flex shrink-0 items-center rounded-full p-0.5',
          isS ? 'h-5 w-8' : 'h-6 w-10',
          checked
            ? 'bg-background-primary justify-end'
            : 'bg-background-tetiary-darker justify-start'
        )}
      >
        <span
          className={cn(
            'bg-background-normal rounded-full',
            isS ? 'size-4' : 'size-5'
          )}
        />
      </span>
      {label && (
        <span className="text-body-1 text-foreground-normal">{label}</span>
      )}
    </label>
  );
}
