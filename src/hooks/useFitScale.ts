import { useLayoutEffect, useState } from 'react';

// 컨텐츠를 컨테이너에 맞춰 축소 비율만 계산 (확대는 하지 않음 — 최대 1)
export function useFitScale<
  C extends HTMLElement = HTMLDivElement,
  T extends HTMLElement = HTMLDivElement,
>() {
  // 데이터 로딩 중 null을 렌더하는 화면(예: HomePage)은 DOM이 나중에 붙으므로,
  // 마운트 시 1회만 도는 useRef 대신 노드가 실제로 붙는 시점에 effect가 다시 도는 콜백 ref(state)를 쓴다
  const [container, containerRef] = useState<C | null>(null);
  const [content, contentRef] = useState<T | null>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    if (!container || !content) return;

    const fit = () => {
      const { clientWidth, clientHeight } = container;
      const { offsetWidth, offsetHeight } = content;
      if (!offsetWidth || !offsetHeight) return;
      setScale(
        Math.min(clientWidth / offsetWidth, clientHeight / offsetHeight, 1)
      );
    };

    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(container);
    ro.observe(content);
    return () => ro.disconnect();
  }, [container, content]);

  return { containerRef, contentRef, scale };
}
