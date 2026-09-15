export type Rect = { left: number; top: number; width: number; height: number };

// container 안에서 (우측 reservedWidth를 뺀) 가시 영역 중앙으로 target을 옮기기 위한 pan 오프셋(px)
export function centerRectOffset(
  container: Rect,
  target: Rect,
  reservedWidth = 0
): { dx: number; dy: number } {
  return {
    dx:
      container.left +
      (container.width - reservedWidth) / 2 -
      (target.left + target.width / 2),
    dy: container.top + container.height / 2 - (target.top + target.height / 2),
  };
}
