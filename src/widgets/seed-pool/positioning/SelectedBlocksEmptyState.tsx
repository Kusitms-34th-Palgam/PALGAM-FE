import PositioningMapIcon from '@/assets/icons/PositioningMapM.svg?react';

// "선택 블럭" 칩이 비어 있을 때(아직 블록을 하나도 선택하지 않음) 안내 문구.
export function SelectedBlocksEmptyState() {
  return (
    <div className="flex flex-col items-center gap-4">
      <PositioningMapIcon className="text-foreground-tetiary size-13" />
      <div className="text-foreground-tetiary flex flex-col items-center gap-3 text-center">
        <p className="text-title-2">블록을 선택해 주세요.</p>
        <p className="text-body-4">
          오른쪽 보드에서 2~10개의 블록을 선택해
          <br />
          포지셔닝 맵을 만들 수 있습니다.
        </p>
      </div>
    </div>
  );
}
