import { cn } from '@/utils/cn';
import { SavedMapsEmptyState } from './SavedMapsEmptyState';

type PositioningMapEmptyViewProps = {
  onStartSelecting?: () => void;
  className?: string;
};

function AxisLabel({
  className,
  children,
}: {
  className?: string;
  children: string;
}) {
  return (
    <p
      className={cn(
        'text-title-3 text-foreground-tetiary pointer-events-none absolute select-none',
        className
      )}
    >
      {children}
    </p>
  );
}

// 저장 맵이 없을 때 메인 캔버스에 보여주는 빈 4분면 배경 — X축 시장성 · Y축 LG 기회도.
// ponytail: 지금은 배경 + 안내 문구만 그린다. 실제 블록을 4분면에 배치·애니메이션하는
// 로직은 다음 단계(선택 상호작용·저장 API 확정) 이후 이 컴포넌트를 확장해 추가한다.
export function PositioningMapEmptyView({
  onStartSelecting,
  className,
}: PositioningMapEmptyViewProps) {
  return (
    <div className={cn('relative h-full w-full overflow-hidden', className)}>
      <div className="border-border-secondary absolute top-1/2 right-0 left-0 border-t border-dashed" />
      <div className="border-border-secondary absolute top-0 bottom-0 left-1/2 border-l border-dashed" />

      <AxisLabel className="top-8 left-1/2 -translate-x-1/2">시장성</AxisLabel>
      <AxisLabel className="top-1/2 right-8 -translate-y-1/2">
        LG 기회도
      </AxisLabel>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <SavedMapsEmptyState onStartSelecting={onStartSelecting} />
      </div>

      <p className="text-body-5 text-foreground-tetiary absolute bottom-4 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
        위치는 선택한 신호들의 상대적 비교 결과입니다 ㅣ 색상은 공식 LG 연관성
        분류를 따름
      </p>
    </div>
  );
}
