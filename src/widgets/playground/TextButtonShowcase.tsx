import { useState } from 'react';
import { TextButton } from '@/components/TextButton';

const VARIANTS = ['primary', 'secondary'] as const;
const SIZES = ['L', 'M', 'S'] as const;

function IconPlus() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M12 5v14M5 12h14" strokeLinecap="round" />
    </svg>
  );
}

function IconChevronRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function TextButtonShowcase() {
  const [showLeftIcon, setShowLeftIcon] = useState(true);
  const [showRightIcon, setShowRightIcon] = useState(true);

  const left = showLeftIcon ? <IconPlus /> : undefined;
  const right = showRightIcon ? <IconChevronRight /> : undefined;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setShowLeftIcon((prev) => !prev)}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          왼쪽 아이콘 토글 ({String(showLeftIcon)})
        </button>
        <button
          type="button"
          onClick={() => setShowRightIcon((prev) => !prev)}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          오른쪽 아이콘 토글 ({String(showRightIcon)})
        </button>
      </div>
      {VARIANTS.map((variant) => (
        <div key={variant} className="flex flex-col gap-3">
          <span className="text-caption-1 text-foreground-tetiary uppercase">
            {variant}
          </span>
          {SIZES.map((size) => (
            <div key={size} className="flex flex-wrap items-center gap-3">
              <TextButton
                variant={variant}
                size={size}
                leftIcon={left}
                rightIcon={right}
              >
                버튼
              </TextButton>
              <TextButton
                variant={variant}
                size={size}
                selected
                leftIcon={left}
                rightIcon={right}
              >
                Selected
              </TextButton>
              <TextButton
                variant={variant}
                size={size}
                disabled
                leftIcon={left}
                rightIcon={right}
              >
                Disabled
              </TextButton>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}
