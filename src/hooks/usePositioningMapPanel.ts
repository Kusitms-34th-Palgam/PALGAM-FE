import { useRef, useState } from 'react';

// hooks/는 widgets/를 import할 수 없다(plan_spec §9) — BottomBarHandle과 구조가
// 같은 타입을 여기서 독립적으로 선언한다. 실제 컴포넌트(BottomBar) 쪽 타입과
// 구조적으로 동일하기만 하면 되므로 값 교환에는 문제없다.
type PositioningModeHandle = {
  startSelection: () => void;
  backToView: () => void;
  backToSelection: () => void;
};

// SelectionBar가 이미 "n/10개 선택됨" UI를 갖고 있어 그 값에 맞춘다
const MAX_SELECTABLE_BLOCKS = 10;

// SeedPoolPage가 좌측 사이드바(SideFilter ↔ PositioningMapLeftSidebar)와 메인 캔버스를
// 전환하는 데 필요한 상태만 담는다. 포지셔닝 맵이 열려 있는지는 URL(`view=positioning`)이
// source of truth라 상위가 isOpen으로 넘겨주고, 이 훅은 블록 선택과 BottomBar 명령(ref)만 가진다.
export function usePositioningMapPanel(isOpen: boolean) {
  const bottomBarRef = useRef<PositioningModeHandle>(null);
  const [selectedBlockIds, setSelectedBlockIds] = useState<Set<number>>(
    new Set()
  );

  // 포지셔닝 맵이 닫히면(뒤로가기 버튼·사이드바 X·브라우저 뒤로가기 모두) 선택도 함께 해제한다.
  // 이미 비어 있으면 같은 참조를 그대로 둔다 — 불필요한 리렌더를 막기 위해.
  // (렌더 중 상태 조정 패턴 — effect로 바꾸면 닫힌 뒤 한 프레임 동안 선택 표시가 남는다)
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (prevIsOpen !== isOpen) {
    setPrevIsOpen(isOpen);
    if (!isOpen) {
      setSelectedBlockIds((prev) => (prev.size === 0 ? prev : new Set()));
    }
  }

  const toggleBlock = (id: number) => {
    setSelectedBlockIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else if (next.size < MAX_SELECTABLE_BLOCKS) {
        next.add(id);
      }
      return next;
    });
  };

  return {
    bottomBarRef,
    selectedBlockIds,
    toggleBlock,
    clearSelection: () => setSelectedBlockIds(new Set()),
    startSelecting: () => bottomBarRef.current?.startSelection(),
    close: () => bottomBarRef.current?.backToView(),
    backToSelection: () => bottomBarRef.current?.backToSelection(),
  };
}
