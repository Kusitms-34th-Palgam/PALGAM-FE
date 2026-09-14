import { useState } from 'react';
import { ChipButton } from '@/components/ChipButton';

const SIZES = ['L', 'M', 'S', 'XS'] as const;

export function ChipButtonShowcase() {
  const [selected, setSelected] = useState(false);

  return (
    <div className="flex items-start gap-8">
      <div className="flex flex-col gap-3">
        {SIZES.map((size) => (
          <div key={size} className="flex flex-wrap items-center gap-3">
            <ChipButton size={size}>선택 블럭</ChipButton>
            <ChipButton size={size} selected>
              선택 블럭
            </ChipButton>
            <ChipButton size={size} disabled>
              선택 블럭
            </ChipButton>
          </div>
        ))}
      </div>
      <ChipButton
        selected={selected}
        onClick={() => setSelected((prev) => !prev)}
      >
        클릭해보세요
      </ChipButton>
    </div>
  );
}
