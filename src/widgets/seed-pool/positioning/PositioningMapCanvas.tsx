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
const CONTENT_SCALE_FACTOR = 1.2;

// 선택된 블록들을 시장성(세로)·LG 기회도(가로) 사분면에 배치한다. TrendMap의 블록 wrapper와
// 같은 layoutId 규칙(`seed-map-block-${id}`)을 써서, 트렌드맵에서 이 캔버스로 전환될 때 motion이
// 버블 위치 → 사분면 위치로 실제 이동하는 공유 레이아웃 애니메이션을 적용한다.
export function PositioningMapCanvas({
  blocks,
  selectedSeedId,
  onSeedClick,
  onEmptyClick,
  panelReservedWidth = 0,
  className,
}: PositioningMapCanvasProps) {
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 });

  // contentSize가 아직 측정 전(0)인 첫 렌더 = 트렌드맵에서 넘어오는 공유 레이아웃 전환(첫
  // 배치) 시점 — 이때만 부드럽게 하고, 측정 이후(드래그·줌 포함 모든 리렌더)는 즉시 반영해
  // 이중 모션을 없앤다. 새 상태/effect 없이 이미 있는 contentSize로 판단한다.
  const isInitialRender = contentSize.width === 0;

  const {
    ref: canvasRef,
    transform,
    centerOn,
    wasDragging,
  } = useCanvasPanZoom(contentSize.width, contentSize.height, AXIS_OVERDRAW_PX);

  // canvasRef(뷰포트)를 직접 측정해 그 배율만큼 콘텐츠 영역을 잡는다 — TrendMap의
  // centerBlock처럼 훅이 반환한 ref를 그대로 읽어도 안전하다(훅 내부와 독립적인 DOM 크기).
  useLayoutEffect(() => {
    const el = canvasRef.current;
    if (!el) return;
    setContentSize({
      width: el.offsetWidth * CONTENT_SCALE_FACTOR,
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
          {blocks.map((block) => {
            const placed = placedById.get(block.blockId);
            if (!placed) return null;

            return (
              <motion.div
                key={block.blockId}
                layoutId={`seed-map-block-${block.blockId}`}
                transition={{
                  layout: isInitialRender
                    ? { duration: 0.4, ease: 'easeInOut' }
                    : { duration: 0 },
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: placed.x, top: placed.y }}
              >
                <Block
                  businessDivision={block.businessDivision}
                  size={scoreToBlockSize(block.overallScore)}
                  score={block.overallScore ?? undefined}
                  item={block.title}
                  product={getBlockProductLabel(block)}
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
