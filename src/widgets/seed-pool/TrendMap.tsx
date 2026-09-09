import { useImperativeHandle, useMemo, type Ref } from 'react';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';
import type { Seed } from '@/types/seed-pool/seed';
import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';
import {
  CELL_PX,
  packSeedPool,
  seedPoolContentPx,
} from '@/utils/seedPoolLayout';
import { Block } from '@/widgets/seed-pool/Block';

export type TrendMapHandle = { resetView: () => void };

type TrendMapProps = {
  seeds: Seed[];
  ref?: Ref<TrendMapHandle>;
};

export function TrendMap({ seeds, ref }: TrendMapProps) {
  const layout = useMemo(
    () =>
      packSeedPool(
        seeds.map((seed) => ({
          id: seed.id,
          size: scoreToBlockSize(seed.score),
          score: seed.score,
        }))
      ),
    [seeds]
  );
  const seedById = useMemo(
    () => new Map(seeds.map((seed) => [seed.id, seed])),
    [seeds]
  );
  const contentWidth = seedPoolContentPx(layout.cols);
  const contentHeight = seedPoolContentPx(layout.rows);
  const {
    ref: canvasRef,
    transform,
    reset,
  } = useCanvasPanZoom(contentWidth, contentHeight);
  useImperativeHandle(ref, () => ({ resetView: reset }), [reset]);

  return (
    <div
      ref={canvasRef}
      className="absolute inset-0 cursor-grab touch-none overflow-hidden active:cursor-grabbing"
    >
      <div
        className="absolute top-1/2 left-1/2 origin-top-left"
        style={{
          transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.scale})`,
        }}
      >
        <div
          className="relative -translate-x-1/2 -translate-y-1/2"
          style={{ width: contentWidth, height: contentHeight }}
        >
          {layout.blocks.map((block) => {
            // block.id는 seeds에서 그대로 온 값이라 항상 매칭된다
            const seed = seedById.get(block.id)!;
            return (
              <div
                key={block.id}
                className="absolute"
                style={{ left: block.col * CELL_PX, top: block.row * CELL_PX }}
              >
                <Block
                  property={seed.property}
                  size={block.size}
                  score={seed.score}
                  item={seed.name}
                  product={seed.product}
                />
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
