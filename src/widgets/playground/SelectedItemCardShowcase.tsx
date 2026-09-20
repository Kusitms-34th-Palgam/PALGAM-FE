import { useState } from 'react';
import type { BusinessDivision } from '@/types/businessDivision';
import { SelectedItemCard } from '@/widgets/seed-pool/positioning/SelectedItemCard';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];
const PROPERTIES: BusinessDivision[] = [
  'KITCHEN_SOLUTION',
  'LIVING_SOLUTION',
  'BUILTIN_COOKING',
  'COMPONENT_SOLUTION',
];

export function SelectedItemCardShowcase() {
  const [checkedNoBadge, setCheckedNoBadge] = useState(true);
  const [checkedMap, setCheckedMap] = useState<
    Record<BusinessDivision, boolean>
  >({
    KITCHEN_SOLUTION: true,
    LIVING_SOLUTION: true,
    BUILTIN_COOKING: true,
    COMPONENT_SOLUTION: true,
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
      {PROPERTIES.map((businessDivision) => (
        <SelectedItemCard
          key={businessDivision}
          title="신발 전용 소형 건조기"
          hashtags={HASHTAGS}
          score={82}
          businessDivision={businessDivision}
          checked={checkedMap[businessDivision]}
          onClick={() =>
            setCheckedMap((prev) => ({
              ...prev,
              [businessDivision]: !prev[businessDivision],
            }))
          }
        />
      ))}
    </div>
  );
}
