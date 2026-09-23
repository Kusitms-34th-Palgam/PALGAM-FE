import { motion } from 'motion/react';
import { useState, useLayoutEffect, useMemo } from 'react';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';
import type { BlockListItem } from '@/types/blocks/blocks';
import type { PositioningMapPreviewBlock } from '@/types/positioningMaps/positioningMaps';
import {
  AXIS_OVERDRAW_PX,
  placePositioningMapPreviewBlocks,
} from '@/utils/positioningMapLayout';
import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';
import { cn } from '@/utils/cn';
import { Block } from '@/widgets/seed-pool/Block';
import { getBlockProductLabel } from '@/widgets/seed-pool/helpers';
import { PositioningMapCaption } from './PositioningMapCaption';
import {
  PositioningMapQuadrantBackground,
  type Quadrant,
} from './PositioningMapQuadrantBackground';

// 캔버스가 실제로 쓰는 필드만 — "최근 본"에서 고른 블록은 BlockListItem 전체를 못 채우므로
// (summary·megaTrends 등 없음) 이 최소 형태로 받아 seeds와 함께 렌더할 수 있게 한다.
export type PositioningMapSeed = Pick<
  BlockListItem,
  'id' | 'businessDivision' | 'overallScore' | 'title' | 'keywords'
>;

type PositioningMapCanvasProps = {
  blocks: PositioningMapPreviewBlock[];
  /** 상세 패널에 표시 중인 블록 — select 상태로 그리고, 놓인 사분면을 강조한다 */
  selectedSeedId?: number | null;
  onSeedClick?: (id: number) => void;
  onEmptyClick?: () => void;
  /** 블록 클릭 시 우측 상세 패널이 가리는 폭 — 이 폭을 뺀 가시 영역 중앙으로 블록을 옮긴다 */
  panelReservedWidth?: number;
  className?: string;
};

// 넉넉한 배율로 콘텐츠 영역을 잡고 useCanvasPanZoom의 fit()이 뷰포트에 맞춰 축소하게 둔다.
// 클수록 fit 배율(0.85 / 이 값)이 작아져 블록이 작게 보인다 — 퍼지는 범위는 그대로다
const CONTENT_SCALE_FACTOR = 1.3;
// 세로는 위 캡션·아래 바텀바 때문에 기본(85%)을 유지하고 가로만 넓게 쓴다
const FIT_RATIO = { width: 0.98, height: 0.85 };

// 블록 등장 시차 — 블록 수가 많아도 전체 등장이 길어지지 않게 상한을 둔다
const APPEAR_STAGGER_S = 0.03;
const APPEAR_MAX_DELAY_S = 0.3;

// 선택된 블록들을 시장성(세로)·LG 기회도(가로) 사분면에 배치한다. 미리보기 응답이 캔버스보다
// 늦게 도착해 블록이 한꺼번에 튀어나오지 않도록, 각 블록은 제자리에서 차례로 페이드·스케일인한다.
export function PositioningMapCanvas({
  blocks,
  selectedSeedId,
  onSeedClick,
  onEmptyClick,
  panelReservedWidth = 0,
  className,
}: PositioningMapCanvasProps) {
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 });

  const {
    ref: canvasRef,
    transform,
    centerOn,
    wasDragging,
  } = useCanvasPanZoom(
    contentSize.width,
    contentSize.height,
    AXIS_OVERDRAW_PX,
    FIT_RATIO
  );

  // canvasRef(뷰포트)를 직접 측정해 그 배율만큼 콘텐츠 영역을 잡는다 — TrendMap의
  // centerBlock처럼 훅이 반환한 ref를 그대로 읽어도 안전하다(훅 내부와 독립적인 DOM 크기).
  // fit()은 가로·세로 중 작은 배율을 쓰므로, 가로를 FIT_RATIO 비율만큼 늘려야 가로 비율까지 실제로 채운다.
  useLayoutEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    setContentSize({
      width:
        el.offsetWidth *
        CONTENT_SCALE_FACTOR *
        (FIT_RATIO.width / FIT_RATIO.height),
      height: el.offsetHeight * CONTENT_SCALE_FACTOR,
    });
  }, [canvasRef]);

  // 드래그·휠마다 이 컴포넌트가 리렌더되므로 배치는 blocks/크기가 바뀔 때만 다시 계산한다.
  // relativeX/Y가 null(미산출·배치 불가)인 블록은 좌표를 지어내지 않고 캔버스에서 제외한다.
  const placedById = useMemo(() => {
    const placeable = blocks.filter(
      (
        block
      ): block is PositioningMapPreviewBlock & {
        relativeX: number;
        relativeY: number;
      } => block.relativeX != null && block.relativeY != null
    );
    const placedBlocks = placePositioningMapPreviewBlocks(
      placeable.map((block) => ({
        id: block.blockId,
        marketActivity: block.relativeX,
        lgOpportunity: block.relativeY,
        size: scoreToBlockSize(block.overallScore),
      })),
      contentSize.width,
      contentSize.height
    );
    return new Map(placedBlocks.map((block) => [block.id, block]));
  }, [blocks, contentSize.width, contentSize.height]);

  const selectedPlaced = selectedSeedId ? placedById.get(selectedSeedId) : null;
  const highlightedQuadrant: Quadrant | undefined = selectedPlaced
    ? `${selectedPlaced.y < contentSize.height / 2 ? 'top' : 'bottom'}-${selectedPlaced.x < contentSize.width / 2 ? 'left' : 'right'}`
    : undefined;

  return (
    <div
      ref={canvasRef}
      onClick={(e) => {
        // 블록(버튼) 클릭은 Block 자체 onClick이 처리하고, 드래그(팬) 직후 click은 제외한다 — TrendMap과 동일
        if ((e.target as HTMLElement).closest('button')) return;
        if (wasDragging.current) return;
        onEmptyClick?.();
      }}
      className={cn(
        'absolute inset-0 cursor-grab touch-none overflow-hidden active:cursor-grabbing',
        className
      )}
    >
      <div
        // panBy(블록 클릭 중앙 정렬)만 animated라 부드럽게 — 드래그·줌은 즉시 반영한다.
        // 배경(사분면·축)과 블록이 같이 움직이도록 개별 블록이 아니라 이 컨테이너를 transition한다
        className={cn(
          'absolute top-1/2 left-1/2 origin-top-left',
          transform.animated && 'transition-transform duration-400 ease-in-out'
        )}
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
        }}
      >
        <div
          className="relative -translate-x-1/2 -translate-y-1/2"
          style={{ width: contentSize.width, height: contentSize.height }}
        >
          <PositioningMapQuadrantBackground
            highlightedQuadrant={highlightedQuadrant}
          />
          {blocks.map((block, index) => {
            const placed = placedById.get(block.blockId);
            if (!placed) return null;

            return (
              <motion.div
                key={block.blockId}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: 0.3,
                  ease: 'easeOut',
                  delay: Math.min(index * APPEAR_STAGGER_S, APPEAR_MAX_DELAY_S),
                }}
                // scale 애니메이션의 transform이 별도 stacking context를 만들어 자식 z-index가
                // 이웃 블록을 못 넘으므로, hover 시 캔버스 쌓임 순서를 올리는 z는 여기 둬야 한다.
                className="absolute -translate-x-1/2 -translate-y-1/2 hover:z-30"
                style={{ left: placed.x, top: placed.y }}
              >
                <Block
                  businessDivision={block.businessDivision}
                  size={scoreToBlockSize(block.overallScore)}
                  score={block.overallScore ?? undefined}
                  item={block.title}
                  product={getBlockProductLabel(block)}
                  hashtags={block.keywords}
                  selected={block.blockId === selectedSeedId}
                  onClick={(e) => {
                    if (wasDragging.current) return;
                    onSeedClick?.(block.blockId);
                    if (onSeedClick)
                      centerOn(e.currentTarget, panelReservedWidth);
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
      <PositioningMapCaption position="top" />
    </div>
  );
}
