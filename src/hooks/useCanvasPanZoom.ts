import { useCallback, useEffect, useRef, useState } from 'react';
import { centerRectOffset } from '@/utils/centerRectOffset';

// false를 적용하여 드래그, 확대 축소일때는 애니메이션을 아예 적용하지 않는다.
type Transform = { x: number; y: number; scale: number; animated: boolean };

const IDENTITY: Transform = { x: 0, y: 0, scale: 1, animated: false };
const MIN_SCALE = 0.2;
const MAX_SCALE = 2;
// 바텀바 돋보기 버튼 1회 클릭당 배율 변화폭 — 휠 줌(연속 스텝)과 별개의 고정 스텝
const ZOOM_STEP_FACTOR = 1.2;
// 이 거리를 넘겨야 팬으로 인정 — 블록 클릭(§7.5)이 미세한 흔들림에 팬으로 삼켜지는 것을 막는다
const DRAG_THRESHOLD_PX = 4;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);

// transform-origin이 뷰포트 중심에 고정돼 있고(top-1/2 left-1/2 origin-top-left 구조),
// translate(x,y)는 그 중심에서 화면 px 단위로 잰 값이다(§panBy 주석). 콘텐츠 박스는 그
// 원점에 중앙 정렬되므로, 로컬 좌표 [-overdrawPx, contentSize+overdrawPx] 구간이 화면 밖으로
// 나가지 않으려면 translate를 ±(scale*(contentSize/2+overdrawPx) - viewportSize/2) 범위로
// clamp하면 된다(대칭). 상한이 음수가 되는 경우(축이 뷰포트보다 작아지는 초저배율 등)는
// 축이 뷰포트를 못 덮으므로 clamp를 건너뛰고 기존처럼 자유 이동시킨다.
function clampAxisTranslate(
  value: number,
  contentSize: number,
  viewportSize: number,
  scale: number,
  overdrawPx: number
): number {
  const bound = scale * (contentSize / 2 + overdrawPx) - viewportSize / 2;
  return bound >= 0 ? clamp(value, -bound, bound) : value;
}

// fit() 시 콘텐츠가 차지할 뷰포트 비율 기본값
export const DEFAULT_FIT_RATIO = { width: 0.9, height: 0.85 };

// 캔버스 전체에 translate/scale 적용 (plan_spec §7.6). Alt+휠 확대/축소, 드래그 팬.
// 콘텐츠 크기가 처음 확정될 때·reset 시 콘텐츠를 뷰포트에 맞춰 축소하고 중앙 정렬한다.
export function useCanvasPanZoom(
  contentWidth: number,
  contentHeight: number,
  axisOverdrawPx?: number,
  fitRatio = DEFAULT_FIT_RATIO
) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<Transform>(IDENTITY);

  // fit()이 최초 1회·reset 시에만 돌도록 콜백 내부 크기는 ref로 읽는다 — 콘텐츠 크기가
  // 나중에 또 바뀌어도(칩 줄바꿈 등) 사용자의 팬/줌을 초기화하지 않는다
  const sizeRef = useRef({
    contentWidth,
    contentHeight,
    axisOverdrawPx,
    fitRatio,
  });
  useEffect(() => {
    sizeRef.current = { contentWidth, contentHeight, axisOverdrawPx, fitRatio };
  }, [contentWidth, contentHeight, axisOverdrawPx, fitRatio]);

  // axisOverdrawPx가 주어졌을 때만 pan을 축이 그려지는 범위로 clamp — effect를 재구독하지
  // 않도록 참조는 안정적으로 유지하고 최신값은 sizeRef에서 읽는다
  const clampToAxis = useCallback((t: Transform): Transform => {
    const el = ref.current;
    const { contentWidth, contentHeight, axisOverdrawPx } = sizeRef.current;
    if (!el || axisOverdrawPx === undefined) return t;
    const { width, height } = el.getBoundingClientRect();
    return {
      ...t,
      x: clampAxisTranslate(t.x, contentWidth, width, t.scale, axisOverdrawPx),
      y: clampAxisTranslate(
        t.y,
        contentHeight,
        height,
        t.scale,
        axisOverdrawPx
      ),
    };
  }, []);

  const fit = useCallback(() => {
    const el = ref.current;
    const { contentWidth, contentHeight, fitRatio } = sizeRef.current;
    if (!el || !contentWidth || !contentHeight) return;
    const { width, height } = el.getBoundingClientRect();
    if (!width || !height) return;
    const scale = clamp(
      Math.min(
        (width * fitRatio.width) / contentWidth,
        (height * fitRatio.height) / contentHeight
      ),
      MIN_SCALE,
      1
    );
    setTransform({ x: 0, y: 0, scale, animated: false });
  }, []);

  // contentWidth/Height가 마운트 시 곧바로 확정되지 않고(예: DOM 측정 후 뒤늦게 채워지는
  // 경우) 0에서 실제 값으로 바뀌는 시점에도 최초 1회 fit을 걸어준다 — 이후 값이 또 바뀌어도
  // (칩 줄바꿈 등) didInitialFit이 막아서 사용자의 팬/줌을 초기화하지 않는다
  const didInitialFit = useRef(false);
  useEffect(() => {
    if (didInitialFit.current || !contentWidth || !contentHeight) return;
    didInitialFit.current = true;
    fit();
  }, [contentWidth, contentHeight, fit]);

  // 화면 px 단위로 팬 이동 (스케일과 무관 — translate는 스케일 이후 적용된다)
  const panBy = useCallback(
    (dx: number, dy: number) => {
      setTransform((t) =>
        clampToAxis({ ...t, x: t.x + dx, y: t.y + dy, animated: true })
      );
    },
    [clampToAxis]
  );

  // target을 (우측 reservedWidth를 뺀) 캔버스 가시 영역 중앙으로 옮긴다 — 블록 클릭 시 상세 패널이 가리는 폭을 비켜준다
  const centerOn = useCallback(
    (target: HTMLElement, reservedWidth = 0) => {
      const canvasRect = ref.current?.getBoundingClientRect();
      if (!canvasRect) return;
      const { dx, dy } = centerRectOffset(
        canvasRect,
        target.getBoundingClientRect(),
        reservedWidth
      );
      panBy(dx, dy);
    },
    [panBy]
  );

  // 버튼 클릭 줌 — x/y(팬 오프셋)는 그대로 두고 scale만 바꾼다. transform-origin(위 panBy
  // 주석의 앵커 지점)이 콘텐츠 정중앙에 고정돼 있어, 커서 위치를 반영하는 휠 줌과 달리 팬
  // 여부와 무관하게 항상 콘텐츠 중앙 기준으로 확대/축소된다 — 의도한 동작.
  const zoomBy = useCallback(
    (factor: number) => {
      setTransform((t) =>
        clampToAxis({
          ...t,
          scale: clamp(t.scale * factor, MIN_SCALE, MAX_SCALE),
          animated: true,
        })
      );
    },
    [clampToAxis]
  );
  const zoomIn = useCallback(() => zoomBy(ZOOM_STEP_FACTOR), [zoomBy]);
  const zoomOut = useCallback(() => zoomBy(1 / ZOOM_STEP_FACTOR), [zoomBy]);

  // 직전 포인터 상호작용이 드래그(임계값 초과)였는지 — 빈 영역 click 핸들러가 드래그 후
  // 발생하는 click까지 "빈 화면 클릭"으로 오인해 상세 패널을 닫아버리는 것을 막는 데 쓴다
  const wasDragging = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (!e.altKey) return;
      e.preventDefault();
      const rect = el.getBoundingClientRect();
      const px = e.clientX - rect.left - rect.width / 2;
      const py = e.clientY - rect.top - rect.height / 2;
      setTransform((t) => {
        const scale = clamp(
          t.scale * Math.exp(-e.deltaY * 0.0015),
          MIN_SCALE,
          MAX_SCALE
        );
        const ratio = scale / t.scale;
        return clampToAxis({
          scale,
          x: px - (px - t.x) * ratio,
          y: py - (py - t.y) * ratio,
          animated: false,
        });
      });
    };

    let origin: { x: number; y: number; id: number } | null = null;
    let panning = false;
    const endDrag = () => {
      origin = null;
      panning = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      origin = { x: e.clientX, y: e.clientY, id: e.pointerId };
      panning = false;
      wasDragging.current = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!origin) return;
      // 임계값 미만 드래그를 캔버스 밖에서 release하면 pointerup을 놓친다 — 다음 move에서 복구
      if (e.buttons === 0) {
        endDrag();
        return;
      }
      const dx = e.clientX - origin.x;
      const dy = e.clientY - origin.y;
      if (!panning) {
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
        panning = true;
        wasDragging.current = true;
        // 임계값을 넘은 시점에만 캡처 — 그 전 클릭은 안쪽 요소로 그대로 전달된다
        if (typeof el.setPointerCapture === 'function') {
          el.setPointerCapture(origin.id);
        }
      }
      origin = { ...origin, x: e.clientX, y: e.clientY };
      setTransform((t) =>
        clampToAxis({ ...t, x: t.x + dx, y: t.y + dy, animated: false })
      );
    };

    el.addEventListener('wheel', onWheel, { passive: false });
    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    return () => {
      el.removeEventListener('wheel', onWheel);
      el.removeEventListener('pointerdown', onPointerDown);
      el.removeEventListener('pointermove', onPointerMove);
      el.removeEventListener('pointerup', endDrag);
      el.removeEventListener('pointercancel', endDrag);
    };
  }, [clampToAxis]);

  return {
    ref,
    transform,
    reset: fit,
    panBy,
    centerOn,
    wasDragging,
    zoomIn,
    zoomOut,
  };
}
