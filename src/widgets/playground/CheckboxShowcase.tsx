import { useState } from 'react';
import { Checkbox } from '@/components/Checkbox';

export function CheckboxShowcase() {
  const [shape, setShape] = useState<'square' | 'circle'>('square');
  const [size, setSize] = useState<'M' | 'S' | 'XS'>('M');
  const [checked, setChecked] = useState(false);
  const [disabled, setDisabled] = useState(false);

  return (
    <div className="flex items-center gap-6">
      <Checkbox
        shape={shape}
        size={size}
        checked={checked}
        disabled={disabled}
        onChange={setChecked}
      />
      <span className="text-body-4">
        shape={shape} / size={size} / checked={String(checked)} / disabled=
        {String(disabled)}
      </span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() =>
            setShape((prev) => (prev === 'square' ? 'circle' : 'square'))
          }
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          shape 전환
        </button>
        <button
          type="button"
          onClick={() =>
            setSize((prev) => (prev === 'M' ? 'S' : prev === 'S' ? 'XS' : 'M'))
          }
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
