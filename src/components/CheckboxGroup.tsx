import { Checkbox } from '@/components/Checkbox';
import { cn } from '@/utils/cn';

type CheckboxGroupProps = {
  size?: 'M' | 'S';
  checked?: boolean;
  disabled?: boolean;
  label: string;
  description: string;
  onChange?: (checked: boolean) => void;
  className?: string;
};

export function CheckboxGroup({
  size = 'M',
  checked = false,
  disabled = false,
  label,
  description,
  onChange,
  className,
}: CheckboxGroupProps) {
  return (
    <div className={cn('flex items-start gap-2', className)}>
      <Checkbox
        size={size}
        checked={checked}
        disabled={disabled}
        onChange={onChange}
      />
      <div
        onClick={disabled ? undefined : () => onChange?.(!checked)}
        className={cn(
          'flex w-[288px] flex-col items-start justify-center break-words',
          !disabled && 'cursor-pointer'
        )}
      >
        <p className="text-body-1 text-foreground-normal w-full">{label}</p>
        <p className="text-body-2 text-foreground-secondary-lighter w-full">
          {description}
        </p>
      </div>
    </div>
  );
}
