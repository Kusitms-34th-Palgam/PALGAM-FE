import { MetricCard } from '@/widgets/home/MetricCard';

const directions = ['up', 'down', 'none'] as const;

export function MetricCardShowcase() {
  return (
    <div className="flex gap-3">
      {directions.map((direction) => (
        <MetricCard
          key={direction}
          badgeText="신규 Signal"
          value={32}
          rankChangeDirection={direction}
          rankChangeCount={2}
        />
      ))}
    </div>
  );
}
