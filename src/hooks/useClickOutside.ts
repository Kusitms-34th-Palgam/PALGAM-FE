import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

export function useClickOutside(
  refs: RefObject<HTMLElement | null>[],
  onOutsideClick: () => void,
  enabled: boolean
) {
  // 호출부가 매 렌더 새 배열 리터럴을 넘기므로, deps에는 넣지 않고 최신 값만 ref로 추적
  const refsRef = useRef(refs);
  useEffect(() => {
    refsRef.current = refs;
  });

  useEffect(() => {
    if (!enabled) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      const isInside = refsRef.current.some((ref) =>
        ref.current?.contains(target)
      );
      if (!isInside) onOutsideClick();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [onOutsideClick, enabled]);
}
