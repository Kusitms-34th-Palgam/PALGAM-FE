import { useMemo } from 'react';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';
import type { Seed } from '@/types/seed-pool/seed';
import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';
import {
  CELL_PX,
  packSeedPool,
  type SeedPoolLayoutMode,
} from '@/utils/seedPoolLayout';
import { Block } from '@/widgets/seed-pool/Block';

type TrendMapProps = {
  seeds: Seed[];
  mode?: SeedPoolLayoutMode;
};

export function TrendMap({ seeds, mode = 'default' }: TrendMapProps) {
  const layout = useMemo(
    () =>
      packSeedPool(
        seeds.map((seed) => ({
          id: seed.id,
          size: scoreToBlockSize(seed.score),
          score: seed.score,
        })),
        mode
      ),
    [seeds, mode]
  );
  const seedById = useMemo(
    () => new Map(seeds.map((seed) => [seed.id, seed])),
    [seeds]
  );
  const contentWidth = layout.cols * CELL_PX - 8;
  const contentHeight = layout.rows * CELL_PX - 8;
  const { ref, transform } = useCanvasPanZoom(contentWidth, contentHeight);

  return (
    <div
      ref={ref}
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
            const seed = seedById.get(block.id);
            if (!seed) return null;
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
