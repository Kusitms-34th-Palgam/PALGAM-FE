import { motion } from 'motion/react';
import {
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type Ref,
} from 'react';
import { Spinner } from '@/components/Spinner';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';
import type { BlockListItem } from '@/types/blocks/blocks';
import { cn } from '@/utils/cn';
import { scoreToBlockSize } from '@/utils/seedPoolBlockSize';
import {
  CELL_PX,
  packSeedPool,
  seedPoolContentPx,
  type SeedPoolLayoutMode,
} from '@/utils/seedPoolLayout';
import { Block } from '@/widgets/seed-pool/Block';
import { getBlockProductLabel } from '@/widgets/seed-pool/helpers';
import {
  BUSINESS_FRAME_PAD,
  BUSINESS_FRAME_PAD_TOP,
  BusinessFrame,
} from '@/widgets/seed-pool/BusinessFrame';

export type TrendMapHandle = {
  resetView: () => void;
  zoomIn: () => void;
  zoomOut: () => void;
};

type TrendMapFrame = { label: string; count: number };

// 블록 등장 시차 — 시드가 수백 개여도 전체 등장이 길어지지 않게 상한을 둔다 (PositioningMapCanvas와 동일)
const APPEAR_STAGGER_S = 0.03;
const APPEAR_MAX_DELAY_S = 0.3;

type TrendMapProps = {
  seeds: BlockListItem[];
  /** true면 캔버스 위에 스피너를 그린다 — 팬/줌 리스너가 마운트 시 ref에 붙으므로 캔버스 div는 로딩 중에도 유지한다 */
  isLoading?: boolean;
  /** true면 캔버스 위에 조회 실패 문구를 그린다 */
  isError?: boolean;
  layoutMode?: SeedPoolLayoutMode;
  /** 있으면 사업부 뷰 — 배경 프레임 + 라벨 칩을 그린다 */
  frame?: TrendMapFrame;
  /** 상세 패널에 표시 중인 블록 id (§7.5) */
  selectedSeedId?: number | null;
  /** 포지셔닝 맵 선택 중인 블록 id 집합 — 있으면 해당 블록에 checked 표시 */
  checkedIds?: Set<number>;
  onSeedClick?: (id: number) => void;
  /** 블록에 마우스를 올렸을 때 (상세 프리패치용) — 드래그(팬) 중엔 호출하지 않는다 */
  onSeedHover?: (id: number) => void;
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
  isLoading = false,
  isError = false,
  layoutMode = 'centered',
  frame,
  selectedSeedId,
  checkedIds,
  onSeedClick,
  onSeedHover,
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
          size: scoreToBlockSize(seed.overallScore),
          // 정렬 tie-break용 — 미산출은 맨 뒤로 보낸다
          score: seed.overallScore ?? 0,
        })),
        layoutMode
      ),
    [seeds, layoutMode]
  );
  const seedById = useMemo(
    () => new Map(seeds.map((seed) => [seed.id, seed])),
    [seeds]
  );

  // 칩이 여러 줄로 늘어나면 그만큼 상단 여백을 키워 블록 위로 겹치지 않게 한다
  const chipRef = useRef<HTMLDivElement>(null);
  const [chipHeight, setChipHeight] = useState(0);
  const [chipWidth, setChipWidth] = useState(0);

  const padX = frame ? BUSINESS_FRAME_PAD : 0;
  // 블록이 적어 프레임이 칩보다 좁아지면 칩이 프레임 밖으로 넘치므로 칩 폭에 맞춰 늘린다
  const contentWidth = Math.max(
    seedPoolContentPx(layout.cols) + padX * 2,
    frame ? chipWidth + BUSINESS_FRAME_PAD * 2 : 0
  );

  useLayoutEffect(() => {
    const h = chipRef.current?.offsetHeight ?? 0;
    const w = chipRef.current?.offsetWidth ?? 0;
    setChipHeight((prev) => (prev === h ? prev : h));
    setChipWidth((prev) => (prev === w ? prev : w));
  }, [frame?.label, frame?.count, contentWidth]);

  const padTop = frame
    ? Math.max(BUSINESS_FRAME_PAD_TOP, BUSINESS_FRAME_PAD * 2 + chipHeight)
    : 0;
  const contentHeight =
    seedPoolContentPx(layout.rows) + padTop + (frame ? BUSINESS_FRAME_PAD : 0);

  const {
    ref: canvasRef,
    transform,
    reset,
    centerOn,
    wasDragging,
    zoomIn,
    zoomOut,
  } = useCanvasPanZoom(contentWidth, contentHeight);
  useImperativeHandle(ref, () => ({ resetView: reset, zoomIn, zoomOut }), [
    reset,
    zoomIn,
    zoomOut,
  ]);

  // 부모가 매 렌더 새로 만드는 콜백은 ref로 최신값만 읽는다 — 아래 블록 목록 memo가
  // 콜백 참조 변화로 깨지지 않게 해, 팬·줌(transform)·부모 리렌더 때 블록 ~100개를 다시 그리지 않는다
  const handlersRef = useRef({
    onSeedClick,
    onSeedHover,
    centerOnClick,
    panelReservedWidth,
  });
  useEffect(() => {
    handlersRef.current = {
      onSeedClick,
      onSeedHover,
      centerOnClick,
      panelReservedWidth,
    };
  });

  const blockNodes = useMemo(
    () =>
      layout.blocks.map((block, index) => {
        // block.id는 seeds에서 그대로 온 값이라 항상 매칭된다
        const seed = seedById.get(block.id)!;
        return (
          <motion.div
            key={block.id}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.3,
              ease: 'easeOut',
              delay: Math.min(index * APPEAR_STAGGER_S, APPEAR_MAX_DELAY_S),
            }}
            // scale 애니메이션의 transform이 별도 stacking context를 만들어 자식 z-index가
            // 이웃 블록을 못 넘으므로, hover 시 캔버스 쌓임 순서를 올리는 z는 여기 둬야 한다.
            className="absolute hover:z-30"
            style={{
              left: block.col * CELL_PX + padX,
              top: block.row * CELL_PX + padTop,
            }}
          >
            <Block
              businessDivision={seed.businessDivision}
              size={block.size}
              score={seed.overallScore ?? undefined}
              item={seed.title}
              product={getBlockProductLabel(seed)}
              hashtags={seed.keywords}
              selected={seed.id === selectedSeedId}
              checked={checkedIds?.has(seed.id)}
              onClick={(e) => {
                // 팬 캡처가 클릭 이벤트까지 버튼으로 재타겟하지 않는 브라우저가 있어(캔버스의
                // onEmptyClick과 별개로) 블록 자체 클릭에도 드래그 여부를 확인해야 한다.
                if (wasDragging.current) return;
                const handlers = handlersRef.current;
                handlers.onSeedClick?.(seed.id);
                if (handlers.centerOnClick)
                  centerOn(e.currentTarget, handlers.panelReservedWidth);
              }}
              onMouseEnter={() => {
                if (wasDragging.current) return;
                handlersRef.current.onSeedHover?.(seed.id);
              }}
            />
          </motion.div>
        );
      }),
    [
      layout,
      seedById,
      padX,
      padTop,
      selectedSeedId,
      checkedIds,
      wasDragging,
      centerOn,
    ]
  );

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
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center">
          <Spinner />
        </div>
      )}
      {isError && (
        <p className="text-body-4 text-foreground-secondary absolute inset-0 flex items-center justify-center">
          불러오지 못했습니다
        </p>
      )}
      <div
        // 중앙 정렬 이동은 블록별이 아니라 캔버스 전체에 트랜지션을 걸어 배경 프레임과 블록이 함께 움직이게 한다.
        // 드래그·휠 줌은 animated === false라 트랜지션 없이 즉시 따라간다.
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
          style={{ width: contentWidth, height: contentHeight }}
        >
          {frame && (
            <BusinessFrame
              chipRef={chipRef}
              label={frame.label}
              count={frame.count}
              width={contentWidth}
              height={contentHeight}
            />
          )}
          {blockNodes}
        </div>
      </div>
    </div>
  );
}
