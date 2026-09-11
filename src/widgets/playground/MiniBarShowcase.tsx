import { useState } from 'react';
import { MiniBar } from '@/components/MiniBar';

export function MiniBarShowcase() {
  const [value, setValue] = useState(40);

  return (
    <div className="flex items-center gap-6">
      <div className="flex w-[250px] flex-col gap-2">
        <MiniBar value={value} color="Red" />
        <MiniBar value={value} color="Dark" />
      </div>
      <span className="text-body-4">value={value}</span>
      <div className="flex gap-2">
        <button
          type="button"
          onClick={() => setValue((prev) => Math.max(0, prev - 10))}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          -10
        </button>
        <button
          type="button"
          onClick={() => setValue((prev) => Math.min(100, prev + 10))}
          className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
        >
          +10
        </button>
      </div>
    </div>
  );
}
