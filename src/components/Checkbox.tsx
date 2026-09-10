import CheckMIcon from '@/assets/icons/CheckM.svg?react';
import CheckSIcon from '@/assets/icons/CheckS.svg?react';
import { cn } from '@/utils/cn';

type CheckboxProps = {
  size?: 'M' | 'S';
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  /** sr-only input의 접근 가능한 이름 (라벨 텍스트가 별도 요소일 때) */
  label?: string;
  className?: string;
};

export function Checkbox({
  size = 'M',
  checked = false,
  disabled = false,
  onChange,
  label,
  className,
}: CheckboxProps) {
  const isS = size === 'S';
  const CheckIcon = isS ? CheckSIcon : CheckMIcon;

  return (
    <label
      className={cn(
        'has-[:focus-visible]:ring-border-primary inline-flex items-center justify-center rounded-[4px] border has-[:focus-visible]:ring-2',
        isS ? 'size-5' : 'size-6',
        disabled ? 'cursor-not-allowed' : 'cursor-pointer',
        disabled
          ? 'bg-background-tetiary border-border-quanternary'
          : checked
            ? 'bg-background-primary border-border-primary'
            : 'bg-background-normal border-border-tetiary',
        className
      )}
    >
      <input
        type="checkbox"
        checked={checked}
        disabled={disabled}
        aria-label={label}
        onChange={(e) => onChange?.(e.target.checked)}
        className="sr-only"
      />
      {checked && (
        <CheckIcon
          aria-hidden="true"
          className={cn(
            'text-foreground-normal-reverse',
            isS ? 'size-3' : 'size-4'
          )}
        />
      )}
    </label>
  );
}
