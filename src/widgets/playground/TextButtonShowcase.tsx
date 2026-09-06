import { useState } from 'react';
import { TextButton } from '@/components/TextButton';

const VARIANTS = ['primary', 'secondary'] as const;
const SIZES = ['L', 'M', 'S'] as const;

export function TextButtonShowcase() {
  const [showLeftIcon, setShowLeftIcon] = useState(true);
  const [showRightIcon, setShowRightIcon] = useState(true);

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
                leftIcon={showLeftIcon}
                rightIcon={showRightIcon}
              >
                버튼
              </TextButton>
              <TextButton
                variant={variant}
                size={size}
                selected
                leftIcon={showLeftIcon}
                rightIcon={showRightIcon}
              >
                Selected
              </TextButton>
              <TextButton
                variant={variant}
                size={size}
                disabled
                leftIcon={showLeftIcon}
                rightIcon={showRightIcon}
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
