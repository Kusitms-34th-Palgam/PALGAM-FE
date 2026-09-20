import PositioningMapIcon from '@/assets/icons/PositioningMapM.svg?react';
import { SolidButton } from '@/components/SolidButton';

type SavedMapsEmptyStateProps = {
  onStartSelecting?: () => void;
};

// 저장 맵이 하나도 없을 때 좌측 사이드바·메인 캔버스 양쪽에서 공유하는 빈 상태 안내.
export function SavedMapsEmptyState({
  onStartSelecting,
}: SavedMapsEmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-4">
      <PositioningMapIcon className="text-foreground-tetiary size-13" />
      <div className="text-foreground-tetiary flex flex-col items-center gap-3 text-center">
        <p className="text-title-2">우선 포지셔닝 맵을 선택해볼까요?</p>
        <p className="text-body-4">
          아직 제작한 포지셔닝 맵이 없습니다.
          <br />
          2~10개의 블럭을 선택해
          <br />
          포지셔닝 맵으로 확인할 수 있습니다.
        </p>
      </div>
      <SolidButton
        variant="secondary"
        size="M"
        leftIcon={false}
        className="text-foreground-secondary-lighter"
        onClick={onStartSelecting}
      >
        블럭 선택하기
      </SolidButton>
    </div>
  );
}
