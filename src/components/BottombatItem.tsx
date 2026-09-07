import { useId, type ReactNode } from 'react';
import { cn } from '@/utils/cn';

type BottombatItemProps = {
  icon?: ReactNode;
  text?: string;
  label: ReactNode;
  type?: 'General' | 'PositioningMap';
  selected?: boolean;
  onClick?: () => void;
  className?: string;
};

export function BottombatItem({
  icon,
  text,
  label,
  type = 'General',
  selected,
  onClick,
  className,
}: BottombatItemProps) {
  const tooltipId = useId();
  const isPositioningMap = type === 'PositioningMap';

  return (
    <button
      type="button"
      aria-pressed={selected}
      aria-labelledby={text ? undefined : tooltipId}
      aria-describedby={text ? tooltipId : undefined}
      onClick={onClick}
      className={cn(
        'group hover:bg-background-secondary-darker relative flex items-center rounded',
        isPositioningMap
          ? 'text-foreground-primary gap-1 px-4 py-3'
          : 'text-foreground-normal gap-2.5 px-3.5 py-3',
        selected && 'bg-background-primary-lighter',
        className
      )}
    >
      <span
        id={tooltipId}
        role="tooltip"
        className="bg-background-secondary-inverse text-body-5 text-foreground-normal-reverse absolute -top-6 left-1/2 hidden -translate-x-1/2 rounded px-1.5 py-0.5 whitespace-nowrap group-hover:block"
      >
        {label}
      </span>
      {icon}
      {text && <p className="text-body-2 whitespace-nowrap">{text}</p>}
    </button>
  );
}
