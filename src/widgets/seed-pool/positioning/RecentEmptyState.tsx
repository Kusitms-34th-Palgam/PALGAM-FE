import SearchMagnifyingIcon from '@/assets/icons/SearchMagnifyingL.svg?react';
import { SolidButton } from '@/components/SolidButton';
import { Link, useNavigate } from '@tanstack/react-router';
import type { ComponentProps } from 'react';

type RecentEmptyStateProps = {
  /** "시그널 확인하기" 버튼의 이동 경로 */
  signalPath: ComponentProps<typeof Link>['to'];
};

// "최근 본" 칩이 비어 있을 때(최근 본 블럭 없음) 안내 문구.
export function RecentEmptyState({ signalPath }: RecentEmptyStateProps) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center gap-4">
      <SearchMagnifyingIcon className="text-foreground-tetiary size-13" />
      <div className="text-foreground-tetiary flex flex-col items-center gap-3 text-center">
        <p className="text-title-2">시드풀에서 더 확인해 볼까요?</p>
        <p className="text-body-4">
          최근 본 블럭이 없습니다.
          <br />
          시드풀에서 시그널을 더 확인하거나
          <br />
          포지셔닝 맵을 먼저 살펴보실 수 있습니다.
        </p>
      </div>
      <SolidButton
        variant="secondary"
        size="M"
        leftIcon={false}
        className="text-foreground-secondary-lighter"
        onClick={() => navigate({ to: signalPath })}
      >
        시그널 확인하기
      </SolidButton>
    </div>
  );
}
