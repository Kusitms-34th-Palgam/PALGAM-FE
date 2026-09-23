import { useEffect, useRef } from 'react';

// 클릭으로 오인하지 않을 최소 드래그 거리(px)
const DRAG_THRESHOLD_PX = 4;

// overflow-x-auto 캐러셀에 마우스 지원을 더한다: 세로 휠(deltaX 없는 마우스)을 가로 스크롤로
// 바꾸고, 브라우저가 기본 지원하지 않는 클릭+드래그 스크롤을 포인터 이벤트로 구현한다
export function useDragScroll<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (e: WheelEvent) => {
      if (e.deltaX !== 0) return;
      el.scrollLeft += e.deltaY;
      e.preventDefault();
    };

    let origin: { x: number; scrollLeft: number; id: number } | null = null;
    let dragging = false;
    const endDrag = () => {
      origin = null;
      dragging = false;
    };
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      origin = { x: e.clientX, scrollLeft: el.scrollLeft, id: e.pointerId };
      dragging = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!origin) return;
      if (e.buttons === 0) {
        endDrag();
        return;
      }
      const dx = e.clientX - origin.x;
      if (!dragging) {
        if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
        dragging = true;
        if (typeof el.setPointerCapture === 'function') {
          el.setPointerCapture(origin.id);
        }
      }
      el.scrollLeft = origin.scrollLeft - dx;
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

  return ref;
}
