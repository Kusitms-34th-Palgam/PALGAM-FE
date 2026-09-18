import { cn } from '@/utils/cn';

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

// 4분면 배경(점선 십자선 + 축 라벨 + 안내 캡션) — X축 시장성 · Y축 LG 기회도.
// PositioningMapEmptyView(빈 상태)와 PositioningMapCanvas(배치된 블록 위)가 함께 재사용한다.
export function PositioningMapQuadrantBackground() {
  return (
    <>
      {/* inset-20(80px)은 positioningMapLayout.ts의 CANVAS_PADDING_PX와 같은 값 —
      블록이 실제로 배치되는 영역 끝까지만 축이 이어지게 한다 */}
      <div className="border-background-tetiary-darker absolute top-1/2 right-20 left-20 border-t border-dashed" />
      <div className="border-background-tetiary-darker absolute top-20 bottom-20 left-1/2 border-l border-dashed" />

      <AxisLabel className="top-8 left-1/2 -translate-x-1/2">시장성</AxisLabel>
      <AxisLabel className="top-1/2 right-8 -translate-y-1/2">
        LG 기회도
      </AxisLabel>

      <div className="bg-foreground-normal-reverse absolute bottom-4 left-1/2 -translate-x-1/2 rounded-lg px-4 py-2">
        <p className="text-body-4 text-foreground-secondary-lighter whitespace-nowrap">
          위치는 선택한 신호들 간의 상대적 비교 결과입니다 | 색상은 공식 LG
          연관성 분류를 따름
        </p>
      </div>
    </>
  );
}
