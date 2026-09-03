import { useState } from 'react';
import { RadioGroup } from '@/components/RadioGroup';

export function RadioGroupShowcase() {
  const [size, setSize] = useState<'M' | 'S'>('M');
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="flex items-center gap-6">
      <RadioGroup
        size={size}
        checked={checked}
        disabled={disabled}
        onChange={setChecked}
        label="라디오버튼"
        description="부가적인 설명이 들어갑니다."
      />
      <span className="text-body-4">
        size={size} / checked={String(checked)} / disabled={String(disabled)}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setSize((prev) => (prev === 'M' ? 'S' : 'M'))}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          size 전환
        </button>
        <button
          type="button"
          onClick={() => setChecked((prev) => !prev)}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          checked 토글
        </button>
        <button
          type="button"
          onClick={() => setDisabled((prev) => !prev)}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          disabled 토글
        </button>
      </div>
    </div>
  );
}
