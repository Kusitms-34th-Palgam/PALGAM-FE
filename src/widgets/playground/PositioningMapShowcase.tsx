import { PositioningMap } from '@/widgets/seed-pool/positioning/PositioningMap';

const SAMPLE_SIGNALS_BY_DIVISION = {
  KITCHEN_SOLUTION: ['신호1'],
  LIVING_SOLUTION: ['신호2', '신호3', '신호4'],
  COMPONENT_SOLUTION: ['신호5', '신호6', '신호7'],
  BUILTIN_COOKING: ['신호8', '신호9'],
};

export function PositioningMapShowcase() {
  return (
    <div className="flex w-[396px] flex-col gap-4">
      <PositioningMap
        title="09051230 포지셔닝 맵"
        date="2026.09.03"
        signal={9}
        signalsByDivision={SAMPLE_SIGNALS_BY_DIVISION}
        onDetailClick={() => alert('자세히 클릭')}
        onCopyClick={() => alert('복사 클릭')}
        onDeleteClick={() => alert('삭제 클릭')}
      />
      <PositioningMap
        title="09051230 포지셔닝 맵"
        date="2026.09.03"
        signal={9}
        signalsByDivision={SAMPLE_SIGNALS_BY_DIVISION}
        selected
        onDetailClick={() => alert('자세히 클릭')}
        onCopyClick={() => alert('복사 클릭')}
        onDeleteClick={() => alert('삭제 클릭')}
      />
    </div>
  );
}
