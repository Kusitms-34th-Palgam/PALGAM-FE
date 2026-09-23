import { PositioningMap } from '@/widgets/seed-pool/positioning/PositioningMap';

const SAMPLE_DIVISION_COUNTS = {
  KITCHEN_SOLUTION: 1,
  LIVING_SOLUTION: 3,
  COMPONENT_SOLUTION: 3,
  BUILTIN_COOKING: 2,
};

export function PositioningMapShowcase() {
  return (
    <div className="flex w-[396px] flex-col gap-4">
      <PositioningMap
        title="09051230 포지셔닝 맵"
        date="2026.09.03"
        signal={9}
        divisionCounts={SAMPLE_DIVISION_COUNTS}
        onDetailClick={() => alert('자세히 클릭')}
        onDeleteClick={() => alert('삭제 클릭')}
      />
      <PositioningMap
        title="09051230 포지셔닝 맵"
        date="2026.09.03"
        signal={9}
        divisionCounts={SAMPLE_DIVISION_COUNTS}
        selected
        onDetailClick={() => alert('자세히 클릭')}
        onDeleteClick={() => alert('삭제 클릭')}
      />
    </div>
  );
}
