import { useRef, useState } from 'react';
import type { BottomBarMode } from './useBottomBarMode';

// hooks/는 widgets/를 import할 수 없다(plan_spec §9) — BottomBarHandle·MapTab과 구조가
// 같은 타입을 여기서 독립적으로 선언한다. 실제 컴포넌트(BottomBar, PositioningMapLeftSidebar)
// 쪽 타입과 구조적으로 동일하기만 하면 되므로 값 교환에는 문제없다.
type PositioningModeHandle = {
  startSelection: () => void;
  backToView: () => void;
};
type PositioningTab = 'positioningMap' | 'savedMap';

// SelectionBar가 이미 "n/10개 선택됨" UI를 갖고 있어 그 값에 맞춘다
const MAX_SELECTABLE_BLOCKS = 10;

// SeedPoolPage가 좌측 사이드바(SideFilter ↔ PositioningMapLeftSidebar)와 메인 캔버스를
// 전환하는 데 필요한 상태만 담는다. BottomBar 자신의 모드 전환 로직(useBottomBarMode)은
// 그대로 두고, 이 훅은 그 모드 변화를 관찰(onModeChange)하고 명령(ref)하는 역할만 한다.
export function usePositioningMapPanel() {
  const bottomBarRef = useRef<PositioningModeHandle>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<PositioningTab>('positioningMap');
  const [selectedBlockIds, setSelectedBlockIds] = useState<Set<string>>(
    new Set()
  );

  const toggleBlock = (id: string) => {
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
    isOpen,
    activeTab,
    selectedBlockIds,
    // 뒤로가기(바텀바)·닫기(사이드바 X)는 모두 결국 BottomBar의 mode를 'view'로 되돌린다 —
    // 여기서 한 번에 처리해 트렌드맵으로 돌아갈 때 선택도 항상 같이 해제되게 한다.
    // 이미 비어 있으면 같은 참조를 그대로 반환한다 — 불필요한 리렌더를 막기 위해.
    onModeChange: (mode: BottomBarMode) => {
      setIsOpen(mode !== 'view');
      if (mode === 'view') {
        setSelectedBlockIds((prev) => (prev.size === 0 ? prev : new Set()));
        // 사이드바는 닫히며 탭이 초기화되므로 여기도 맞춘다 — 안 그러면 다시 열 때
        // 사이드바는 '포지셔닝 맵'인데 페이지는 '저장 맵'으로 판단해 캔버스가 빈 화면이 된다
        setActiveTab('positioningMap');
      }
    },
    onTabChange: setActiveTab,
    toggleBlock,
    clearSelection: () => setSelectedBlockIds(new Set()),
    startSelecting: () => bottomBarRef.current?.startSelection(),
    close: () => bottomBarRef.current?.backToView(),
  };
}
