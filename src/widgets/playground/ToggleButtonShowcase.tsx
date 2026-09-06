import { useState } from 'react';
import { ToggleButton } from '@/components/ToggleButton';

export function ToggleButtonShowcase() {
  const [size, setSize] = useState<'L' | 'S'>('L');
  const [checked, setChecked] = useState(false);
  const [hasLabel, setHasLabel] = useState(true);

  return (
    <div className="flex items-center gap-6">
      <ToggleButton
        size={size}
        checked={checked}
        onChange={setChecked}
        label={hasLabel ? '토글버튼' : undefined}
        ariaLabel="토글버튼"
      />
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setSize((prev) => (prev === 'L' ? 'S' : 'L'))}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          size 전환
        </button>
        <button
          type="button"
          onClick={() => setHasLabel((prev) => !prev)}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          라벨 유무 전환
        </button>
      </div>
    </div>
  );
}
