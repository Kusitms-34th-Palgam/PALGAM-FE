import { useState } from 'react';
import CheckSIcon from '@/assets/icons/CheckS.svg?react';
import { cn } from '@/utils/cn';

type FilterChipProperty = '미래사업' | '혁신사업' | '안정사업' | '확장사업';

// Tailwind는 정적 클래스 문자열만 스캔하므로 색상별 전체 클래스명을 그대로 나열한다.
const PROPERTY_STYLE: Record<
  FilterChipProperty,
  { bg: string; bgSelected: string; text: string }
> = {
  미래사업: {
    bg: 'bg-background-pink-lighter',
    bgSelected: 'bg-background-pink-darker',
    text: 'text-foreground-pink',
  },
  혁신사업: {
    bg: 'bg-background-green-lighter',
    bgSelected: 'bg-background-green-darker',
    text: 'text-foreground-green',
  },
  안정사업: {
    bg: 'bg-background-yellow-lighter',
    bgSelected: 'bg-background-yellow-darker',
    text: 'text-foreground-yellow',
  },
  확장사업: {
    bg: 'bg-background-blue-lighter',
    bgSelected: 'bg-background-blue-darker',
    text: 'text-foreground-blue',
  },
};

type FilterChipProps = {
  property: FilterChipProperty;
  defaultSelected?: boolean;
  onToggle?: (selected: boolean) => void;
  className?: string;
};

export function FilterChip({
  property,
  defaultSelected = false,
  onToggle,
  className,
}: FilterChipProps) {
  const [selected, setSelected] = useState(defaultSelected);
  const style = PROPERTY_STYLE[property];

  const handleClick = () => {
    const next = !selected;
    setSelected(next);
    onToggle?.(next);
  };

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={handleClick}
      className={cn(
        'inline-flex cursor-pointer items-center gap-1 rounded py-1 pr-3 pl-2',
        selected ? style.bgSelected : style.bg,
        className
      )}
    >
      <CheckSIcon
        aria-hidden="true"
        className={cn(
          'size-3',
          selected ? 'text-foreground-normal-reverse' : style.text
        )}
      />
      <p
        className={cn(
          'text-title-5 whitespace-nowrap',
          selected ? 'text-foreground-normal-reverse' : style.text
        )}
      >
        {property}
      </p>
    </button>
  );
}
