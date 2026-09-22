import { useEffect, useState } from 'react';
import type { ViewType } from '@/types/seed-pool/viewType';

// BottomBar가 화면 하단에 보여주는 바(bar)의 네 가지 모드.
// - view: 기본 상태. 트렌드 맵(BubbleViewBar) 또는 리스트(ListViewBar) 표시
// - selection: 포지셔닝 맵을 만들기 위해 버블(시드)을 선택하는 중
// - mapEdit: 선택을 마치고 맵 이름(mapText)을 입력하는 중
// - mapEditAddBlock: 맵 저장 완료 후, 추가 블록 선택 진입을 기다리는 상태
export type BottomBarMode =
  'view' | 'selection' | 'mapEdit' | 'mapEditAddBlock';

// view를 뺀 나머지 — 포지셔닝 맵이 열려 있을 때만 의미가 있는 하위 단계
type PositioningStep = Exclude<BottomBarMode, 'view'>;

type UseBottomBarModeParams = {
  // 뷰 타입(트렌드 맵 ↔ 리스트)과 포지셔닝 맵 열림 여부는 URL(`view`)이 source of truth라
  // 상위(SeedPoolPage)가 소유한다. 이 훅은 값을 받아 쓰고, 바꾸고 싶을 때 콜백으로 요청만 한다.
  onViewTypeChange: (viewType: ViewType) => void;
  isPositioning: boolean;
  onPositioningChange: (isPositioning: boolean) => void;
  // 맵 저장(handleSaveMap) 시 실제 생성 요청을 트리거하는 콜백. 이름 유효성 검사(빈 문자열
  // 방지)는 이 훅이 맡고, 실제 생성 로직(API 호출)은 상위에 위임한다. API가 비동기라 저장
  // 성공 후에야 mapEditAddBlock으로 넘어가야 하므로 onSuccess를 함께 넘긴다
  // (handleCommentSubmit과 같은 패턴).
  onCreateMap?: (mapName: string, onSuccess: () => void) => void;
  // mapText는 좌측 사이드바 제목 입력란과 동시에 편집돼야 해서(§한글 조합 이슈로 ref 왕복
  // 대신 단일 상태 공유가 필요) 이 훅이 아니라 상위(SeedPoolPage)가 소유한다.
  mapText: string;
  onMapTextChange: (text: string) => void;
  // 맵 이름 입력 중 뒤로가기 확인(Dialog) 후 블록 선택을 비운다 — 선택 상태(selectedBlockIds)는
  // usePositioningMapPanel이 상위에서 소유해 이 훅이 직접 지울 수 없다.
  onCancelMapEdit?: () => void;
};

// BottomBar의 모드 전환 상태 머신을 담당하는 훅.
// BottomBar 컴포넌트 자체는 mode에 따른 JSX 분기만 갖도록, 상태와 전환 로직을 이쪽으로 분리했다
// (컴포넌트 길이 60줄 제한, .claude/rules/code_style.md 참고).
export function useBottomBarMode({
  onViewTypeChange,
  isPositioning,
  onPositioningChange,
  onCreateMap,
  mapText,
  onMapTextChange,
  onCancelMapEdit,
}: UseBottomBarModeParams) {
  // step은 의도적으로 URL에 넣지 않는 로컬 상태라, 브라우저 뒤로가기는 한 단계 전이 아니라 view 이탈로 동작한다.
  // TODO: 맵 만드는 중 뒤로가기 시 이전 step으로 이동하도록 처리.
  const [step, setStep] = useState<PositioningStep>('selection');
  const mode: BottomBarMode = isPositioning ? step : 'view';

  // 포지셔닝 맵이 닫히면(뒤로가기 버튼이든 브라우저 뒤로가기든) 하위 단계를 처음으로 돌려,
  // 다음에 다시 진입했을 때 이전 단계가 남지 않게 한다.
  // (렌더 중 상태 조정 패턴 — effect로 setState하면 리렌더가 한 번 더 발생한다)
  const [prevIsPositioning, setPrevIsPositioning] = useState(isPositioning);
  if (prevIsPositioning !== isPositioning) {
    setPrevIsPositioning(isPositioning);
    if (!isPositioning) setStep('selection');
  }

  // 입력 중이던 맵 이름도 함께 비운다. 상위가 소유한 상태라 렌더 중에는 바꿀 수 없어 effect에서 요청한다.
  useEffect(() => {
    if (!isPositioning) onMapTextChange('');
  }, [isPositioning, onMapTextChange]);

  const backToView = () => onPositioningChange(false);
  const startSelection = () => {
    setStep('selection');
    onPositioningChange(true);
  };
  // 포지셔닝 맵은 유지한 채(URL view=positioning 그대로) 하위 단계만 기본값으로 되돌린다 —
  // 맵 저장 완료 후 "뒤로가기"로 저장 맵 탭으로 돌아갈 때 쓰인다(startSelection과 달리 URL은 건드리지 않는다)
  const backToSelection = () => setStep('selection');
  const startMapEdit = () => setStep('mapEdit');
  // 이름 입력 중 뒤로가기 확인(Dialog)에서 "해제"를 누르면 — 포지셔닝 맵은 유지한 채
  // 블록 선택 단계로 돌아간다(view=positioning 그대로, backToView와 달리 닫지 않는다)
  const cancelMapEdit = () => {
    onCancelMapEdit?.();
    setStep('selection');
  };

  // 세그먼트 컨트롤의 left/right 선택값을 실제 ViewType으로 변환해 상위에 요청한다.
  const handleViewTypeChange = (selected: 'left' | 'right') =>
    onViewTypeChange(selected === 'left' ? 'trendMap' : 'list');

  // 맵 이름이 비어있으면(공백만 입력해도) 저장을 막는다.
  // 저장 API가 성공한 뒤에야 추가 블록 선택 화면(mapEditAddBlock)으로 넘어간다 —
  // 맵을 만들고 나면 곧바로 블록을 채우는 플로우이기 때문.
  const handleSaveMap = () => {
    if (!mapText.trim()) return;
    onCreateMap?.(mapText.trim(), () => setStep('mapEditAddBlock'));
  };

  return {
    mode,
    backToView,
    startSelection,
    backToSelection,
    startMapEdit,
    cancelMapEdit,
    handleViewTypeChange,
    handleSaveMap,
  };
}
