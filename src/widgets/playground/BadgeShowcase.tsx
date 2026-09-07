import { Badge } from '@/components/Badge';

const sizes = ['M', 'S'] as const;
const tones = ['Strong', 'Light'] as const;
const colors = ['Red', 'Dark'] as const;

export function BadgeShowcase() {
  return (
    <div className="flex flex-col gap-3">
      {sizes.map((size) => (
        <div key={size} className="flex items-center gap-3">
          {tones.map((tone) =>
            colors.map((color) => (
              <Badge
                key={`${tone}-${color}`}
                size={size}
                tone={tone}
                color={color}
              >
                뱃지
              </Badge>
            ))
          )}
        </div>
      ))}
    </div>
  );
}
