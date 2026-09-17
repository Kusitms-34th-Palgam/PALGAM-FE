import { SingleBadge } from '@/components/SingleBadge';

const properties = ['FUTURE', 'INNOVATION', 'STABLE', 'EXPANSION'] as const;
const sizes = ['M', 'S'] as const;
const tones = ['Strong', 'Natural'] as const;

export function SingleBadgeShowcase() {
  return (
    <div className="flex flex-col gap-3">
      {sizes.map((size) =>
        tones.map((tone) => (
          <div key={`${size}-${tone}`} className="flex items-center gap-2">
            {properties.map((property) => (
              <SingleBadge
                key={property}
                property={property}
                size={size}
                tone={tone}
              />
            ))}
          </div>
        ))
      )}
    </div>
  );
}
