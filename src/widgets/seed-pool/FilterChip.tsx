import { useState } from 'react';
import CheckSIcon from '@/assets/icons/CheckS.svg?react';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import { SEED_POOL_PROPERTY_STYLE } from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';

type FilterChipProps = {
  property: SeedPoolProperty;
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
  const style = SEED_POOL_PROPERTY_STYLE[property];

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
        selected ? style.darker : style.lighter,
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
        {SEED_POOL_PROPERTY_LABEL[property]}
      </p>
    </button>
  );
}
