import { useState } from 'react';
import { TrendScoreDistribution } from '@/widgets/home/TrendScoreDistribution';

export function TrendScoreDistributionShowcase() {
  const [counts, setCounts] = useState<
    [number, number, number, number, number]
  >([30, 30, 30, 30, 30]);

  const updateCount = (index: number, delta: number) => {
    setCounts((prev) => {
      const next = [...prev] as typeof prev;
      next[index] = Math.max(0, prev[index] + delta);
      return next;
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <div className="w-150">
        <TrendScoreDistribution counts={counts} />
      </div>
      <div className="flex flex-col gap-2">
        {counts.map((count, index) => (
          <div key={index} className="flex items-center gap-2">
            <span className="text-body-4 w-12">{index + 1}단계</span>
            <span className="text-body-4 w-8">{count}</span>
            <button
              type="button"
              onClick={() => updateCount(index, -10)}
              className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
            >
              -10
            </button>
            <button
              type="button"
              onClick={() => updateCount(index, 10)}
              className="border-border-tetiary text-caption-1 rounded border px-2 py-1"
            >
              +10
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
