import { useCallback, useEffect, useRef, useState } from 'react';

type Transform = { x: number; y: number; scale: number };

const IDENTITY: Transform = { x: 0, y: 0, scale: 1 };
const MIN_SCALE = 0.2;
const MAX_SCALE = 2;

const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);

// 캔버스 전체에 translate/scale 적용 (plan_spec §7.6). Alt+휠 확대/축소, 드래그 팬.
// 마운트 시·reset 시 콘텐츠를 뷰포트에 맞춰 축소하고 중앙 정렬한다.
export function useCanvasPanZoom(contentWidth: number, contentHeight: number) {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState<Transform>(IDENTITY);

  const fit = useCallback(() => {
    const el = ref.current;
    if (!el || !contentWidth || !contentHeight) return;
    const { width, height } = el.getBoundingClientRect();
    if (!width || !height) return;
    const scale = clamp(
      Math.min((width * 0.9) / contentWidth, (height * 0.85) / contentHeight),
      MIN_SCALE,
      1
    );
    setTransform({ x: 0, y: 0, scale });
  }, [contentWidth, contentHeight]);

  useEffect(() => {
    fit();
  }, [fit]);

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
        };
      });
    };

    let drag: { x: number; y: number } | null = null;
    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      drag = { x: e.clientX, y: e.clientY };
      // 포인터 캡처는 있으면 좋은 정도 — 미지원 환경(jsdom 등)에서도 드래그는 동작한다
      if (typeof el.setPointerCapture === 'function') {
        el.setPointerCapture(e.pointerId);
      }
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!drag) return;
      const dx = e.clientX - drag.x;
      const dy = e.clientY - drag.y;
      drag = { x: e.clientX, y: e.clientY };
      setTransform((t) => ({ ...t, x: t.x + dx, y: t.y + dy }));
    };
    const endDrag = () => {
      drag = null;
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

  return { ref, transform, reset: fit };
}
