import { SingleBadge } from '@/widgets/seed-pool/SingleBadge';

const properties = ['미래사업', '혁신사업', '안정사업', '확장사업'] as const;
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
