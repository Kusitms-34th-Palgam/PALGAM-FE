import { AXIS_OVERDRAW_PX } from '@/utils/positioningMapLayout';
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

export type Quadrant =
  'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';

// 축선처럼 콘텐츠 영역 밖(AXIS_OVERDRAW_PX)까지 칠해서, 줌아웃·팬으로 콘텐츠 밖을 봐도 사분면이 끊기지 않게 한다
const QUADRANT_STYLE: Record<Quadrant, React.CSSProperties> = {
  'top-left': {
    top: -AXIS_OVERDRAW_PX,
    left: -AXIS_OVERDRAW_PX,
    right: '50%',
    bottom: '50%',
  },
  'top-right': {
    top: -AXIS_OVERDRAW_PX,
    right: -AXIS_OVERDRAW_PX,
    left: '50%',
    bottom: '50%',
  },
  'bottom-left': {
    bottom: -AXIS_OVERDRAW_PX,
    left: -AXIS_OVERDRAW_PX,
    right: '50%',
    top: '50%',
  },
  'bottom-right': {
    bottom: -AXIS_OVERDRAW_PX,
    right: -AXIS_OVERDRAW_PX,
    left: '50%',
    top: '50%',
  },
};

type PositioningMapQuadrantBackgroundProps = {
  /** 선택된 블록이 놓인 사분면 — 배경색으로 강조한다 */
  highlightedQuadrant?: Quadrant;
};

// 4분면 배경(점선 십자선 + 축 라벨) — Y축 시장성 · X축 LG 기회도.
// PositioningMapEmptyView(빈 상태)와 PositioningMapCanvas(배치된 블록 위)가 함께 재사용한다.
export function PositioningMapQuadrantBackground({
  highlightedQuadrant,
}: PositioningMapQuadrantBackgroundProps) {
  return (
    <>
      {highlightedQuadrant && (
        <div
          data-testid="highlighted-quadrant"
          className="bg-background-tetiary-darker absolute opacity-42"
          style={QUADRANT_STYLE[highlightedQuadrant]}
        />
      )}
      {/* AXIS_OVERDRAW_PX만큼 콘텐츠 영역 경계 밖으로 더 그린다 — useCanvasPanZoom의 pan
      범위 clamp가 같은 값을 참조해서, 드래그해도 이 축 밖으로는 안 나가게 한다 */}
      <div
        className="border-background-tetiary-darker absolute top-1/2 border-t border-dashed"
        style={{ left: -AXIS_OVERDRAW_PX, right: -AXIS_OVERDRAW_PX }}
      />
      <div
        className="border-background-tetiary-darker absolute left-1/2 border-l border-dashed"
        style={{ top: -AXIS_OVERDRAW_PX, bottom: -AXIS_OVERDRAW_PX }}
      />

      <AxisLabel className="top-8 left-1/2 -translate-x-1/2">시장성</AxisLabel>
      <AxisLabel className="top-1/2 right-8 -translate-y-1/2">
        LG 기회도
      </AxisLabel>
    </>
  );
}
