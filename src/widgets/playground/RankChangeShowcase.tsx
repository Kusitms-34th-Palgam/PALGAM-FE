import { RankChange } from '@/components/RankChange';

const sizes = ['M', 'L'] as const;
const directions = ['up', 'down', 'none'] as const;

export function RankChangeShowcase() {
  return (
    <div className="flex flex-col gap-3">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-3">
          {directions.map((direction) => (
            <RankChange
              key={direction}
              size={size}
              direction={direction}
              count={2}
            />
          ))}
        </div>
      ))}
    </div>
  );
}
