import CheckMIcon from '@/assets/icons/CheckM.svg?react';
import CheckSIcon from '@/assets/icons/CheckS.svg?react';
import CircleCheckFilledIcon from '@/assets/icons/multicolor/CircleCheckFilled.svg?react';
import { cn } from '@/utils/cn';

type CheckboxProps = {
  shape?: 'square' | 'circle';
  size?: 'M' | 'S' | 'XS';
  checked?: boolean;
  disabled?: boolean;
  onChange?: (checked: boolean) => void;
  /** sr-only input의 접근 가능한 이름 (라벨 텍스트가 별도 요소일 때) */
  label?: string;
  className?: string;
};

const CIRCLE_SIZE_CLASS = { M: 'size-6', S: 'size-5', XS: 'size-4' } as const;

export function Checkbox({
  shape = 'square',
  size = 'M',
  checked = false,
  disabled = false,
  onChange,
  label,
  className,
}: CheckboxProps) {
  const input = (
    <input
      type="checkbox"
      checked={checked}
      disabled={disabled}
      aria-label={label}
      onChange={(e) => onChange?.(e.target.checked)}
      className="sr-only"
    />
  );

  if (shape === 'circle') {
    // circle 디자인은 disabled 전용 상태가 없어 default와 동일하게 렌더한다.
    const selected = checked && !disabled;

    return (
      <label
        className={cn(
          'has-[:focus-visible]:ring-border-primary inline-flex rounded-full has-[:focus-visible]:ring-2',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          selected ? 'text-foreground-primary' : 'text-foreground-tetiary',
          className
        )}
      >
        {input}
        <CircleCheckFilledIcon
          aria-hidden="true"
          className={CIRCLE_SIZE_CLASS[size]}
        />
      </label>
    );
  }

  // square는 XS 디자인이 없어 S와 동일하게 취급한다 (그대로 두면 XS가 M보다 커 보이는 역전이 생김).
  const isS = size === 'S' || size === 'XS';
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
      {input}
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
