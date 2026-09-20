import { SingleBadge } from '@/components/SingleBadge';

const properties = [
  'KITCHEN_SOLUTION',
  'LIVING_SOLUTION',
  'BUILTIN_COOKING',
  'COMPONENT_SOLUTION',
] as const;
const sizes = ['M', 'S'] as const;
const tones = ['Strong', 'Natural'] as const;

export function SingleBadgeShowcase() {
  return (
    <div className="flex flex-col gap-3">
      {sizes.map((size) =>
        tones.map((tone) => (
          <div key={`${size}-${tone}`} className="flex items-center gap-2">
            {properties.map((businessDivision) => (
              <SingleBadge
                key={businessDivision}
                businessDivision={businessDivision}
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
