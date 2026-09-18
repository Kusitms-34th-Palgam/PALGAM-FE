import { motion } from 'motion/react';
import {
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type Ref,
} from 'react';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import type { Seed } from '@/types/seed-pool/seed';
import { centerRectOffset } from '@/utils/centerRectOffset';
import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';
import {
  CELL_PX,
  packSeedPool,
  seedPoolContentPx,
  type SeedPoolLayoutMode,
} from '@/utils/seedPoolLayout';
import { Block } from '@/widgets/seed-pool/Block';
import {
  BUSINESS_FRAME_PAD,
  BUSINESS_FRAME_PAD_TOP,
  BusinessFrame,
} from '@/widgets/seed-pool/BusinessFrame';

export type TrendMapHandle = { resetView: () => void };

type TrendMapFrame = { label: string; products: string[]; count: number };

type TrendMapProps = {
  seeds: Seed[];
  layoutMode?: SeedPoolLayoutMode;
  /** 있으면 사업부 뷰 — 배경 프레임 + 라벨 칩을 그린다 */
  frame?: TrendMapFrame;
  /** null/미전달이면 전부 표시. 배열이면 product가 목록에 없는 블록을 그 자리에서 숨긴다 */
  visibleProducts?: string[] | null;
  /** null/미전달이면 전부 표시. 배열이면 property가 목록에 없는 블록을 그 자리에서 숨긴다 */
  visibleProperties?: SeedPoolProperty[] | null;
  /** 상세 패널에 표시 중인 블록 id (§7.5) */
  selectedSeedId?: string | null;
  /** 포지셔닝 맵 선택 중인 블록 id 집합 — 있으면 해당 블록에 checked 표시 */
  checkedIds?: Set<string>;
  onSeedClick?: (id: string) => void;
  /** 블록이 아닌 빈 영역 클릭 시 (상세 패널 닫기) */
  onEmptyClick?: () => void;
  /** 우측에 겹치는 패널 너비(px) — 있으면 블록 클릭 시 그만큼 뺀 가시 영역 중앙으로 이동 */
  panelReservedWidth?: number;
  /** 블록 클릭 시 가운데로 이동할지 — 상세 패널이 뜨는 화면에서만 필요. 기본 true */
  centerOnClick?: boolean;
  ref?: Ref<TrendMapHandle>;
};

export function TrendMap({
  seeds,
  layoutMode = 'centered',
  frame,
  visibleProducts,
  visibleProperties,
  selectedSeedId,
  checkedIds,
  onSeedClick,
  onEmptyClick,
  panelReservedWidth = 0,
  centerOnClick = true,
  ref,
}: TrendMapProps) {
  const layout = useMemo(
    () =>
      packSeedPool(
        seeds.map((seed) => ({
          id: seed.id,
          size: scoreToBlockSize(seed.score),
          score: seed.score,
        })),
        layoutMode
      ),
    [seeds, layoutMode]
  );
  const seedById = useMemo(
    () => new Map(seeds.map((seed) => [seed.id, seed])),
    [seeds]
  );

  const padX = frame ? BUSINESS_FRAME_PAD : 0;
  const contentWidth = seedPoolContentPx(layout.cols) + padX * 2;

  // 칩이 여러 줄로 늘어나면 그만큼 상단 여백을 키워 블록 위로 겹치지 않게 한다
  const chipRef = useRef<HTMLDivElement>(null);
  const [chipHeight, setChipHeight] = useState(0);
  const productsKey = frame?.products.join('|') ?? '';
  useLayoutEffect(() => {
    const h = chipRef.current?.offsetHeight ?? 0;
    setChipHeight((prev) => (prev === h ? prev : h));
  }, [frame?.label, frame?.count, productsKey, contentWidth]);

  const padTop = frame
    ? Math.max(BUSINESS_FRAME_PAD_TOP, BUSINESS_FRAME_PAD * 2 + chipHeight)
    : 0;
  const contentHeight =
    seedPoolContentPx(layout.rows) + padTop + (frame ? BUSINESS_FRAME_PAD : 0);

  const {
    ref: canvasRef,
    transform,
    reset,
    panBy,
    wasDragging,
  } = useCanvasPanZoom(contentWidth, contentHeight);
  useImperativeHandle(ref, () => ({ resetView: reset }), [reset]);

  // 클릭한 블록을 (우측 패널을 뺀) 가시 영역 중앙으로 이동
  const centerBlock = (blockEl: HTMLElement) => {
    const canvasRect = canvasRef.current?.getBoundingClientRect();
    if (!canvasRect) return;
    const { dx, dy } = centerRectOffset(
      canvasRect,
      blockEl.getBoundingClientRect(),
      panelReservedWidth
    );
    panBy(dx, dy);
  };

  return (
    <div
      ref={canvasRef}
      onClick={(e) => {
        // 블록(버튼) 클릭은 그 자체 onClick으로 처리하고, 빈 영역 클릭만 상세 패널을 닫는다.
        // 드래그(팬) 직후 발생하는 click은 제외 — 패널을 열어둔 채 캔버스를 둘러보다 손을
        // 뗀 순간 패널이 닫혀버리는 것을 막는다.
        if ((e.target as HTMLElement).closest('button')) return;
        if (wasDragging.current) return;
        onEmptyClick?.();
      }}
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
          {frame && (
            <BusinessFrame
              chipRef={chipRef}
              label={frame.label}
              products={frame.products}
              count={frame.count}
              width={contentWidth}
              height={contentHeight}
            />
          )}
          {layout.blocks.map((block) => {
            // block.id는 seeds에서 그대로 온 값이라 항상 매칭된다
            const seed = seedById.get(block.id)!;
            return (
              <motion.div
                key={block.id}
                layoutId={`seed-map-block-${seed.id}`}
                // 드래그·휠 줌 중엔 캔버스 transform이 계속 바뀌면서 블록의 화면상 위치도
                // 매번 바뀐 것처럼 측정된다 — 이걸 매번 애니메이션하면 흐물거리는 느낌이 나서
                // (transform.animated === false) duration 0으로 즉시 스냅시킨다. panBy로
                // 발생하는 중앙 정렬(블록 클릭)만 animated === true라 부드럽게 전환된다.
                transition={{
                  layout: transform.animated
                    ? { duration: 0.4, ease: 'easeInOut' }
                    : { duration: 0 },
                }}
                hidden={
                  (visibleProducts != null &&
                    !visibleProducts.includes(seed.product)) ||
                  (visibleProperties != null &&
                    !visibleProperties.includes(seed.property))
                }
                className="absolute"
                style={{
                  left: block.col * CELL_PX + padX,
                  top: block.row * CELL_PX + padTop,
                }}
              >
                <Block
                  property={seed.property}
                  size={block.size}
                  score={seed.score}
                  item={seed.name}
                  product={seed.product}
                  selected={seed.id === selectedSeedId}
                  checked={checkedIds?.has(seed.id)}
                  onClick={(e) => {
                    // 팬 캡처가 클릭 이벤트까지 버튼으로 재타겟하지 않는 브라우저가 있어(캔버스의
                    // onEmptyClick과 별개로) 블록 자체 클릭에도 드래그 여부를 확인해야 한다.
                    if (wasDragging.current) return;
                    onSeedClick?.(seed.id);
                    if (centerOnClick) centerBlock(e.currentTarget);
                  }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
