import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type SegmentItemProps = {
  icon: ReactNode;
  text: string;
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function SegmentItem({
  icon,
  text,
  selected = false,
  onClick,
  className,
}: SegmentItemProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={cn(
        'flex cursor-pointer items-center gap-1 rounded p-2.5 transition-colors duration-200',
        selected ? 'bg-background-normal' : 'hover:bg-background-tetiary',
        className
      )}
    >
      {icon}
      <p className="text-title-6 text-foreground-normal-lighter whitespace-nowrap">
        {text}
      </p>
    </button>
  );
}
