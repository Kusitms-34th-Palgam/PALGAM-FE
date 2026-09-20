import { motion } from 'motion/react';
import { useState, useLayoutEffect } from 'react';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';
import type { Seed } from '@/types/seed-pool/seed';
import {
  AXIS_OVERDRAW_PX,
  packPositioningMap,
} from '@/utils/positioningMapLayout';
import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';
import { cn } from '@/utils/cn';
import { Block } from '@/widgets/seed-pool/Block';
import { PositioningMapCaption } from './PositioningMapCaption';
import { PositioningMapQuadrantBackground } from './PositioningMapQuadrantBackground';

type PositioningMapCanvasProps = {
  seeds: Seed[];
  className?: string;
};

// 넉넉한 배율로 콘텐츠 영역을 잡고 useCanvasPanZoom의 fit()이 뷰포트에 맞춰 축소하게 둔다.
const CONTENT_SCALE_FACTOR = 1.2;

// 선택된 블록들을 시장성(세로)·LG 기회도(가로) 사분면에 배치한다. TrendMap의 블록 wrapper와
// 같은 layoutId 규칙(`seed-map-block-${id}`)을 써서, 트렌드맵에서 이 캔버스로 전환될 때 motion이
// 버블 위치 → 사분면 위치로 실제 이동하는 공유 레이아웃 애니메이션을 적용한다.
export function PositioningMapCanvas({
  seeds,
  className,
}: PositioningMapCanvasProps) {
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 });

  // contentSize가 아직 측정 전(0)인 첫 렌더 = 트렌드맵에서 넘어오는 공유 레이아웃 전환(첫
  // 배치) 시점 — 이때만 부드럽게 하고, 측정 이후(드래그·줌 포함 모든 리렌더)는 즉시 반영해
  // 이중 모션을 없앤다. 새 상태/effect 없이 이미 있는 contentSize로 판단한다.
  const isInitialRender = contentSize.width === 0;

  const { ref: canvasRef, transform } = useCanvasPanZoom(
    contentSize.width,
    contentSize.height,
    AXIS_OVERDRAW_PX
  );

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

  const placedBlocks = packPositioningMap(
    seeds.map((seed) => ({
      id: seed.id,
      marketabilityScore: seed.marketabilityScore ?? 0,
      lgOpportunityScore: seed.lgOpportunityScore ?? 0,
      size: scoreToBlockSize(seed.score),
    })),
    contentSize.width,
    contentSize.height
  );
  const placedById = new Map(placedBlocks.map((block) => [block.id, block]));

  return (
    <div
      ref={canvasRef}
      className={cn(
        'absolute inset-0 cursor-grab touch-none overflow-hidden active:cursor-grabbing',
        className
      )}
    >
      <div
        className="absolute top-1/2 left-1/2 origin-top-left"
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
        }}
      >
        <div
          className="relative -translate-x-1/2 -translate-y-1/2"
          style={{ width: contentSize.width, height: contentSize.height }}
        >
          <PositioningMapQuadrantBackground />
          {seeds.map((seed) => {
            const placed = placedById.get(seed.id);
            if (!placed) return null;

            return (
              <motion.div
                key={seed.id}
                layoutId={`seed-map-block-${seed.id}`}
                transition={{
                  layout: isInitialRender
                    ? { duration: 0.4, ease: 'easeInOut' }
                    : { duration: 0 },
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2"
                style={{ left: placed.x, top: placed.y }}
              >
                <Block
                  property={seed.property}
                  size={scoreToBlockSize(seed.score)}
                  score={seed.score}
                  item={seed.name}
                  product={seed.product}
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
