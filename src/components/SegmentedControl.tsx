import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { SegmentItem } from '@/components/SegmentItem';

type SegmentedControlProps = {
  leftIcon: ReactNode;
  leftText: string;
  rightIcon: ReactNode;
  rightText: string;
  selected: 'left' | 'right';
  onSelectedChange: (selected: 'left' | 'right') => void;
  className?: string;
};

export function SegmentedControl({
  leftIcon,
  leftText,
  rightIcon,
  rightText,
  selected,
  onSelectedChange,
  className,
}: SegmentedControlProps) {
  return (
    <div
      className={cn(
        'bg-background-secondary-darker flex h-12 w-fit items-center rounded-md p-1',
        className
      )}
    >
      <SegmentItem
        icon={leftIcon}
        text={leftText}
        selected={selected === 'left'}
        onClick={() => onSelectedChange('left')}
      />
      <SegmentItem
        icon={rightIcon}
        text={rightText}
        selected={selected === 'right'}
        onClick={() => onSelectedChange('right')}
      />
    </div>
  );
}
