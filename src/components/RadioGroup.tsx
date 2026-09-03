import { RadioButton } from '@/components/RadioButton';
import { cn } from '@/utils/cn';

type RadioGroupProps = {
  size?: 'M' | 'S';
  checked?: boolean;
  disabled?: boolean;
  label: string;
  description: string;
  onClick?: () => void;
  className?: string;
};

export function RadioGroup({
  size = 'M',
  checked = false,
  disabled = false,
  label,
  description,
  onClick,
  className,
}: RadioGroupProps) {
  return (
    <div
      onClick={disabled ? undefined : onClick}
      className={cn(
        'flex items-start gap-2',
        !disabled && 'cursor-pointer',
        className
      )}
    >
      <RadioButton size={size} checked={checked} disabled={disabled} />
      <div className="flex w-[288px] flex-col items-start justify-center break-words">
        <p className="text-body-1 text-foreground-normal w-full">{label}</p>
        <p className="text-body-2 text-foreground-secondary-lighter w-full">
          {description}
        </p>
      </div>
    </div>
  );
}
