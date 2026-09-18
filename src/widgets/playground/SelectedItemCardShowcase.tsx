import { useState } from 'react';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { SelectedItemCard } from '@/widgets/seed-pool/positioning/SelectedItemCard';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];
const PROPERTIES: SeedPoolProperty[] = [
  'FUTURE',
  'INNOVATION',
  'STABLE',
  'EXPANSION',
];

export function SelectedItemCardShowcase() {
  const [checkedNoBadge, setCheckedNoBadge] = useState(true);
  const [checkedMap, setCheckedMap] = useState<
    Record<SeedPoolProperty, boolean>
  >({
    FUTURE: true,
    INNOVATION: true,
    STABLE: true,
    EXPANSION: true,
  });

  return (
    <div className="flex flex-col gap-2">
      <SelectedItemCard
        title="신발 전용 소형 건조기"
        hashtags={HASHTAGS}
        score={82}
        checked={checkedNoBadge}
        onClick={() => setCheckedNoBadge((prev) => !prev)}
      />
      <SelectedItemCard
        title="신발 전용 소형 건조기"
        hashtags={HASHTAGS}
        score={82}
        showCheckbox={false}
      />
      {PROPERTIES.map((property) => (
        <SelectedItemCard
          key={property}
          title="신발 전용 소형 건조기"
          hashtags={HASHTAGS}
          score={82}
          property={property}
          checked={checkedMap[property]}
          onClick={() =>
            setCheckedMap((prev) => ({ ...prev, [property]: !prev[property] }))
          }
        />
      ))}
    </div>
  );
}
