import { useCallback, useRef, useState } from 'react';
import ChevronDownS from '@/assets/icons/ChevronDownS.svg?react';
import { useClickOutside } from '@/hooks/useClickOutside';
import { cn } from '@/utils/cn';

type MenuTriggerItem = {
  label: string;
  indicatorClassName?: string;
};

type MenuTriggerProps = {
  label: string;
  items: MenuTriggerItem[];
  onSelect?: (item: string) => void;
  className?: string;
};

export function MenuTrigger({
  label,
  items,
  onSelect,
  className,
}: MenuTriggerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const selectedIndicatorClassName = items.find(
    (item) => item.label === label
  )?.indicatorClassName;

  const closeMenu = useCallback(() => setIsOpen(false), []);
  useClickOutside([containerRef], closeMenu, isOpen);

  function handleSelect(item: string) {
    onSelect?.(item);
    setIsOpen(false);
  }

  return (
    <div ref={containerRef} className={cn('relative w-[120px]', className)}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={cn(
          'flex h-9 w-full items-center justify-center gap-1 rounded-md px-2.5 py-1.5',
          'bg-background-normal hover:bg-background-secondary hover:cursor-pointer'
        )}
      >
        <span className="flex min-w-0 flex-1 items-center justify-center gap-1.5">
          {selectedIndicatorClassName && (
            <span
              className={cn(
                'size-1.5 shrink-0 rounded-full',
                selectedIndicatorClassName
              )}
            />
          )}
          <span className="text-body-2 text-foreground-normal min-w-0 truncate text-center">
            {label}
          </span>
        </span>
        <ChevronDownS
          className={cn(
            'text-foreground-normal size-4 shrink-0 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>
      <div
        inert={!isOpen}
        className={cn(
          'absolute top-full left-0 z-10 grid w-max min-w-full pt-1 transition-[grid-template-rows,opacity] duration-200 ease-out',
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        )}
      >
        <ul
          role="menu"
          className="border-border-secondary bg-background-normal overflow-hidden rounded-md border"
        >
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                type="button"
                role="menuitem"
                onClick={() => handleSelect(item.label)}
                className="text-body-2 text-foreground-normal hover:bg-background-secondary flex min-h-9 w-full items-center justify-center gap-1.5 px-2.5 py-1.5 text-center whitespace-nowrap hover:cursor-pointer"
              >
                {item.indicatorClassName && (
                  <span
                    className={cn(
                      'size-1.5 shrink-0 rounded-full',
                      item.indicatorClassName
                    )}
                  />
                )}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
