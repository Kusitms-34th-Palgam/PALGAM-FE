import { useState } from 'react';
import type { ViewType } from '@/types/seed-pool/viewType';

// BottomBar가 화면 하단에 보여주는 바(bar)의 네 가지 모드.
// - view: 기본 상태. 트렌드 맵(BubbleViewBar) 또는 리스트(ListViewBar) 표시
// - selection: 포지셔닝 맵을 만들기 위해 버블(시드)을 선택하는 중
// - mapEdit: 선택을 마치고 맵 이름(mapText)을 입력하는 중
// - mapEditAddBlock: 맵 저장 완료 후, 추가 블록 선택 진입을 기다리는 상태
export type BottomBarMode =
  'view' | 'selection' | 'mapEdit' | 'mapEditAddBlock';

type UseBottomBarModeParams = {
  // 뷰 타입(트렌드 맵 ↔ 리스트) 변경을 상위(SeedPoolPage)에 알리는 콜백.
  // 상위가 데이터 조회 방식 등을 바꾸는 데 쓰므로 내부 상태 변경과 별개로 항상 호출해줘야 한다.
  onViewTypeChange?: (viewType: ViewType) => void;
  // 맵 저장(handleSaveMap) 시 실제 생성 요청을 트리거하는 콜백.
  // 이름 유효성 검사(빈 문자열 방지)는 이 훅이 맡고, 실제 생성 로직은 상위에 위임한다.
  onCreateMap?: (mapName: string) => void;
  // 추가 블록 선택 화면으로 돌아갈 때(handleAddBlock) 이전 선택을 초기화하기 위해 호출.
  onClearSelection: () => void;
  // mapText는 좌측 사이드바 제목 입력란과 동시에 편집돼야 해서(§한글 조합 이슈로 ref 왕복
  // 대신 단일 상태 공유가 필요) 이 훅이 아니라 상위(SeedPoolPage)가 소유한다.
  mapText: string;
  onMapTextChange: (text: string) => void;
};

// BottomBar의 모드 전환 상태 머신을 담당하는 훅.
// BottomBar 컴포넌트 자체는 mode에 따른 JSX 분기만 갖도록, 상태와 전환 로직을 이쪽으로 분리했다
// (컴포넌트 길이 60줄 제한, .claude/rules/code_style.md 참고).
export function useBottomBarMode({
  onViewTypeChange,
  onCreateMap,
  onClearSelection,
  mapText,
  onMapTextChange,
}: UseBottomBarModeParams) {
  const [mode, setMode] = useState<BottomBarMode>('view');
  const [viewType, setViewType] = useState<ViewType>('trendMap');

  // selection/mapEdit 등 어느 모드에서든 기본 view 모드로 복귀.
  // 입력 중이던 맵 이름도 함께 비워, 다음에 mapEdit에 다시 진입했을 때 이전 입력이 남지 않게 한다.
  const backToView = () => {
    setMode('view');
    onMapTextChange('');
  };

  const startSelection = () => setMode('selection');
  const startMapEdit = () => setMode('mapEdit');

  // 세그먼트 컨트롤의 left/right 선택값을 실제 ViewType으로 변환해
  // 내부 상태(viewType)와 상위 콜백(onViewTypeChange)을 함께 갱신한다.
  const handleViewTypeChange = (selected: 'left' | 'right') => {
    const next: ViewType = selected === 'left' ? 'trendMap' : 'list';
    setViewType(next);
    onViewTypeChange?.(next);
  };

  // 맵 이름이 비어있으면(공백만 입력해도) 저장을 막는다.
  // 저장에 성공하면 바로 추가 블록 선택 화면(mapEditAddBlock)으로 넘어간다 —
  // 맵을 만들고 나면 곧바로 블록을 채우는 플로우이기 때문.
  const handleSaveMap = () => {
    if (!mapText.trim()) return;
    onCreateMap?.(mapText);
    setMode('mapEditAddBlock');
  };

  // "추가 블록 선택" 클릭 시 이전 selection 상태(선택된 시드)를 지우고 selection 모드로 재진입한다.
  // mapText도 함께 초기화해, 다음 맵 생성 시 이전에 입력했던 이름이 남지 않게 한다.
  const handleAddBlock = () => {
    onClearSelection();
    setMode('selection');
    onMapTextChange('');
  };

  return {
    mode,
    viewType,
    backToView,
    startSelection,
    startMapEdit,
    handleViewTypeChange,
    handleSaveMap,
    handleAddBlock,
  };
}
