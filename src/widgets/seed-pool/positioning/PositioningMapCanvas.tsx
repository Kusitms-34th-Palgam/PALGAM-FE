import { motion } from 'motion/react';
import { useRef, useState, useLayoutEffect } from 'react';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';
import type { Seed } from '@/types/seed-pool/seed';
import { packPositioningMap } from '@/utils/positioningMapLayout';
import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';
import { cn } from '@/utils/cn';
import { Block } from '@/widgets/seed-pool/Block';
import { PositioningMapQuadrantBackground } from './PositioningMapQuadrantBackground';

type PositioningMapCanvasProps = {
  seeds: Seed[];
  className?: string;
};

// 선택된 블록들을 시장성(세로)·LG 기회도(가로) 사분면에 배치한다. TrendMap의 블록 wrapper와
// 같은 layoutId 규칙(`seed-map-block-${id}`)을 써서, 트렌드맵에서 이 캔버스로 전환될 때 motion이
// 버블 위치 → 사분면 위치로 실제 이동하는 공유 레이아웃 애니메이션을 적용한다.
export function PositioningMapCanvas({
  seeds,
  className,
}: PositioningMapCanvasProps) {
  // contentRef가 inset-0로 부모(canvasRef)를 그대로 채우므로 측정값은 뷰포트 크기와 같다 —
  // TrendMap과 달리 배치 자체가 격자를 만들지 않아 별도의 "콘텐츠 크기" 계산이 필요 없다.
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentSize, setContentSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const el = contentRef.current;
    if (!el) return;
    setContentSize({ width: el.offsetWidth, height: el.offsetHeight });
  }, []);

  // contentSize가 아직 측정 전(0)인 첫 렌더 = 트렌드맵에서 넘어오는 공유 레이아웃 전환(첫
  // 배치) 시점 — 이때만 부드럽게 하고, 측정 이후(드래그·줌 포함 모든 리렌더)는 즉시 반영해
  // 이중 모션을 없앤다. 새 상태/effect 없이 이미 있는 contentSize로 판단한다.
  const isInitialRender = contentSize.width === 0;

  const { ref: canvasRef, transform } = useCanvasPanZoom(
    contentSize.width,
    contentSize.height
  );

  const placedBlocks = packPositioningMap(
    seeds.map((seed) => ({
      id: seed.id,
      marketabilityScore: seed.marketabilityScore ?? 0,
      lgOpportunityScore: seed.lgOpportunityScore ?? 0,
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
        ref={contentRef}
        className="absolute inset-0"
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
        }}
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
  );
}
