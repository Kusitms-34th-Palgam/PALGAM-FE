import { useState } from 'react';
import { BarItem } from '@/components/BarItem';

export function BarItemShowcase() {
  const [value, setValue] = useState(40);

  return (
    <div className="flex items-center gap-6">
      <div className="flex w-[250px] flex-col gap-2">
        <BarItem value={value} maxValue={100} rank="Top" />
        <BarItem value={value} maxValue={100} rank="Default" />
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
