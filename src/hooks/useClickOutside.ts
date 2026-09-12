import { useEffect } from 'react';
import type { RefObject } from 'react';

export function useClickOutside(
  refs: RefObject<HTMLElement | null>[],
  onOutsideClick: () => void,
  enabled: boolean
) {
  useEffect(() => {
    if (!enabled) return;

    function handlePointerDown(event: PointerEvent) {
      const target = event.target as Node;
      const isInside = refs.some((ref) => ref.current?.contains(target));
      if (!isInside) onOutsideClick();
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [refs, onOutsideClick, enabled]);
}
