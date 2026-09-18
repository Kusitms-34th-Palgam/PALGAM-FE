import { useCallback, useEffect, useRef, useState } from 'react';

// false를 적용하여 드래그, 확대 축소일때는 애니메이션을 아예 적용하지 않는다.
type Transform = { x: number; y: number; scale: number; animated: boolean };

const IDENTITY: Transform = { x: 0, y: 0, scale: 1, animated: false };
const MIN_SCALE = 0.2;
const MAX_SCALE = 2;
// 이 거리를 넘겨야 팬으로 인정 — 블록 클릭(§7.5)이 미세한 흔들림에 팬으로 삼켜지는 것을 막는다
const DRAG_THRESHOLD_PX = 4;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);

// 캔버스 전체에 translate/scale 적용 (plan_spec §7.6). Alt+휠 확대/축소, 드래그 팬.
// 마운트 시·reset 시 콘텐츠를 뷰포트에 맞춰 축소하고 중앙 정렬한다.
export function useCanvasPanZoom(contentWidth: number, contentHeight: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<Transform>(IDENTITY);

  // fit이 마운트·reset 시에만 돌도록 크기는 ref로 읽는다 — 콘텐츠 크기가 바뀌었다고
  // (칩 줄바꿈 등) 사용자의 팬/줌을 초기화하지 않는다
  const sizeRef = useRef({ contentWidth, contentHeight });
  useEffect(() => {
    sizeRef.current = { contentWidth, contentHeight };
  }, [contentWidth, contentHeight]);

  const fit = useCallback(() => {
    const el = ref.current;
    const { contentWidth, contentHeight } = sizeRef.current;
    if (!el || !contentWidth || !contentHeight) return;
    const { width, height } = el.getBoundingClientRect();
    if (!width || !height) return;
    const scale = clamp(
      Math.min((width * 0.9) / contentWidth, (height * 0.85) / contentHeight),
      MIN_SCALE,
      1
    );
    setTransform({ x: 0, y: 0, scale, animated: false });
  }, []);

  useEffect(() => {
    fit();
  }, [fit]);

  // 화면 px 단위로 팬 이동 (스케일과 무관 — translate는 스케일 이후 적용된다)
  const panBy = useCallback((dx: number, dy: number) => {
    setTransform((t) => ({ ...t, x: t.x + dx, y: t.y + dy, animated: true }));
  }, []);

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
        return {
          scale,
          x: px - (px - t.x) * ratio,
          y: py - (py - t.y) * ratio,
          animated: false,
        };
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
      setTransform((t) => ({
        ...t,
        x: t.x + dx,
        y: t.y + dy,
        animated: false,
      }));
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
  }, []);

  return { ref, transform, reset: fit, panBy, wasDragging };
}
