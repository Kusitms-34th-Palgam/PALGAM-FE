import { HeatmapItem } from '@/components/HeatmapItem';

const levels = [1, 2, 3, 4, 5] as const;

export function HeatmapItemShowcase() {
  return (
    <div className="flex items-center gap-3">
      {levels.map((level) => (
        <HeatmapItem key={level} number={124} level={level} />
      ))}
    </div>
  );
}
