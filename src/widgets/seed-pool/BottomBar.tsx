import ArrowUndoUpLeftIcon from '@/assets/icons/ArrowUndoUpLeftM.svg?react';
import BookmarkIcon from '@/assets/icons/BookmarkM.svg?react';
import ChatCircleDotsIcon from '@/assets/icons/ChatCircleDotsM.svg?react';
import ChevronLeftIcon from '@/assets/icons/ChevronLeftM.svg?react';
import ChevronRightIcon from '@/assets/icons/ChevronRightM.svg?react';
import ClockIcon from '@/assets/icons/ClockM.svg?react';
import HamburgerIcon from '@/assets/icons/HamburgerM.svg?react';
import MoreGridSmallIcon from '@/assets/icons/MoreGridSmallM.svg?react';
import PositioningMapIcon from '@/assets/icons/PositioningMapM.svg?react';
import SearchMagnifyingIcon from '@/assets/icons/SearchMagnifyingM.svg?react';
import ShrinkIcon from '@/assets/icons/ShrinkM.svg?react';
import { BottombatItem } from '@/components/BottombatItem';
import { Dialog } from '@/components/Dialog';
import { PagenationItem } from '@/components/PagenationItem';
import { SegmentedControl } from '@/components/SegmentedControl';
import { SolidButton } from '@/components/SolidButton';
import { TextField } from '@/components/TextField';
import type { ViewType } from '@/types/seed-pool/viewType';
import { useBottomBarMode, type BottomBarMode } from '@/hooks/useBottomBarMode';
import { cn } from '@/utils/cn';
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';

const PAGE_WINDOW_SIZE = 4;

const ZOOM_LABEL = (
  <>
    <span>확대</span>
    <span className="text-foreground-tetiary-lighter">
      {' '}
      | Option+ 마우스 휠
    </span>
  </>
);

// drop-shadow는 filter라서 Safari가 레이어를 캐시하고 콘텐츠 폭이 바뀌어도 무효화하지
// 않는다(탭 전환 등 강제 리페인트 전까지 이전 폭 유지). 불투명 사각형엔 box-shadow로 충분.
const barClassName =
  'bg-background-normal shadow-lg flex w-max items-center gap-3 rounded-lg p-2';

function Divider() {
  return (
    <div
      aria-hidden="true"
      className="bg-border-secondary h-10 w-px shrink-0"
    />
  );
}

type ViewTypeTailProps = {
  selected: 'left' | 'right';
  onViewTypeChange: (selected: 'left' | 'right') => void;
  isCommentPanelOpen: boolean;
  onCommentClick?: () => void;
  isBookmarkPanelOpen: boolean;
  onBookmarkClick?: () => void;
  isRecentViewPanelOpen: boolean;
  onRecentViewClick?: () => void;
};

function ViewTypeTail({
  selected,
  onViewTypeChange,
  isCommentPanelOpen,
  onCommentClick,
  isBookmarkPanelOpen,
  onBookmarkClick,
  isRecentViewPanelOpen,
  onRecentViewClick,
}: ViewTypeTailProps) {
  return (
    <>
      <Divider />
      <BottombatItem
        icon={<ChatCircleDotsIcon className="size-5" />}
        label="코멘트"
        selected={isCommentPanelOpen}
        onClick={onCommentClick}
      />
      <BottombatItem
        icon={<BookmarkIcon className="size-5" />}
        label="북마크"
        selected={isBookmarkPanelOpen}
        onClick={onBookmarkClick}
      />
      <BottombatItem
        icon={<ClockIcon className="size-5" />}
        label="최근 본"
        selected={isRecentViewPanelOpen}
        onClick={onRecentViewClick}
      />
      <Divider />
      <SegmentedControl
        leftIcon={<MoreGridSmallIcon className="size-5" />}
        leftText="트렌드 맵"
        rightIcon={<HamburgerIcon className="size-5" />}
        rightText="리스트"
        selected={selected}
        onSelectedChange={onViewTypeChange}
      />
    </>
  );
}

type BubbleViewBarProps = {
  onViewTypeChange: (selected: 'left' | 'right') => void;
  onStartSelection: () => void;
  onFitView?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  isCommentPanelOpen: boolean;
  onCommentClick?: () => void;
  isBookmarkPanelOpen: boolean;
  onBookmarkClick?: () => void;
  isRecentViewPanelOpen: boolean;
  onRecentViewClick?: () => void;
  className?: string;
};

function BubbleViewBar({
  onViewTypeChange,
  onStartSelection,
  onFitView,
  onZoomIn,
  onZoomOut,
  isCommentPanelOpen,
  onCommentClick,
  isBookmarkPanelOpen,
  onBookmarkClick,
  isRecentViewPanelOpen,
  onRecentViewClick,
  className,
}: BubbleViewBarProps) {
  return (
    <div className={cn(barClassName, className)}>
      <BottombatItem
        icon={<SearchMagnifyingIcon className="size-5" />}
        label={ZOOM_LABEL}
        onClick={(e) => (e.altKey ? onZoomOut?.() : onZoomIn?.())}
      />
      <BottombatItem
        icon={<ShrinkIcon className="size-5" />}
        label="전체 보기"
        onClick={onFitView}
      />
      <ViewTypeTail
        selected="left"
        onViewTypeChange={onViewTypeChange}
        isCommentPanelOpen={isCommentPanelOpen}
        onCommentClick={onCommentClick}
        isBookmarkPanelOpen={isBookmarkPanelOpen}
        onBookmarkClick={onBookmarkClick}
        isRecentViewPanelOpen={isRecentViewPanelOpen}
        onRecentViewClick={onRecentViewClick}
      />
      <Divider />
      <BottombatItem
        type="PositioningMap"
        icon={<PositioningMapIcon className="size-5" />}
        label="포지셔닝 맵"
        onClick={onStartSelection}
      />
    </div>
  );
}

type ListViewBarProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onViewTypeChange: (selected: 'left' | 'right') => void;
  isCommentPanelOpen: boolean;
  onCommentClick?: () => void;
  isBookmarkPanelOpen: boolean;
  onBookmarkClick?: () => void;
  isRecentViewPanelOpen: boolean;
  onRecentViewClick?: () => void;
  className?: string;
};

function ListViewBar({
  currentPage,
  totalPages,
  onPageChange,
  onViewTypeChange,
  isCommentPanelOpen,
  onCommentClick,
  isBookmarkPanelOpen,
  onBookmarkClick,
  isRecentViewPanelOpen,
  onRecentViewClick,
  className,
}: ListViewBarProps) {
  const safePage = Math.min(Math.max(currentPage, 1), Math.max(totalPages, 1));
  const windowStart =
    Math.floor((safePage - 1) / PAGE_WINDOW_SIZE) * PAGE_WINDOW_SIZE + 1;
  const windowEnd = Math.min(windowStart + PAGE_WINDOW_SIZE - 1, totalPages);
  const pageNumbers = Array.from(
    { length: Math.max(windowEnd - windowStart + 1, 0) },
    (_, i) => windowStart + i
  );
  const hasPrevWindow = windowStart > 1;
  const hasNextWindow = windowEnd < totalPages;

  return (
    <div className={cn(barClassName, className)}>
      <BottombatItem
        icon={<ChevronLeftIcon className="size-5" />}
        label="이전으로"
        onClick={() =>
          hasPrevWindow && onPageChange(windowStart - PAGE_WINDOW_SIZE)
        }
        className={cn(!hasPrevWindow && 'pointer-events-none opacity-40')}
      />
      {pageNumbers.map((page) => (
        <PagenationItem
          key={page}
          page={page}
          active={page === currentPage}
          onClick={() => onPageChange(page)}
        />
      ))}
      <BottombatItem
        icon={<ChevronRightIcon className="size-5" />}
        label="다음으로"
        onClick={() =>
          hasNextWindow && onPageChange(windowStart + PAGE_WINDOW_SIZE)
        }
        className={cn(!hasNextWindow && 'pointer-events-none opacity-40')}
      />
      <ViewTypeTail
        selected="right"
        onViewTypeChange={onViewTypeChange}
        isCommentPanelOpen={isCommentPanelOpen}
        onCommentClick={onCommentClick}
        isBookmarkPanelOpen={isBookmarkPanelOpen}
        onBookmarkClick={onBookmarkClick}
        isRecentViewPanelOpen={isRecentViewPanelOpen}
        onRecentViewClick={onRecentViewClick}
      />
    </div>
  );
}

type SelectionBarProps = {
  selectedCount: number;
  onClearSelection: () => void;
  onBack: () => void;
  onCreateMap: () => void;
  onFitView?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  className?: string;
};

function SelectionBar({
  selectedCount,
  onClearSelection,
  onBack,
  onCreateMap,
  onFitView,
  onZoomIn,
  onZoomOut,
  className,
}: SelectionBarProps) {
  const isActive = selectedCount > 0;
  // 포지셔닝 맵은 최소 2개부터 만들 수 있다
  const canCreateMap = selectedCount >= 2;

  return (
    <div className={cn('flex w-max flex-col items-stretch gap-2', className)}>
      {isActive && (
        <div className="flex h-[27px] items-center justify-between">
          <p className="flex items-baseline gap-1">
            <span className="text-title-2 text-foreground-primary">
              {selectedCount}
            </span>
            <span className="text-body-1 text-foreground-secondary">
              /10개 선택됨
            </span>
          </p>
          <button
            type="button"
            onClick={onClearSelection}
            className="text-body-3 text-foreground-tetiary cursor-pointer underline"
          >
            전체 취소
          </button>
        </div>
      )}
      <div className={barClassName}>
        <BottombatItem
          icon={<ArrowUndoUpLeftIcon className="size-5" />}
          label="뒤로가기"
          onClick={onBack}
        />
        <Divider />
        <BottombatItem
          icon={<SearchMagnifyingIcon className="size-5" />}
          label={ZOOM_LABEL}
          onClick={(e) => (e.altKey ? onZoomOut?.() : onZoomIn?.())}
        />
        <BottombatItem
          icon={<ShrinkIcon className="size-5" />}
          label="전체 보기"
          onClick={onFitView}
        />
        <Divider />
        <SolidButton
          size="M"
          variant="primary"
          leftIcon={<PositioningMapIcon className="size-5" />}
          rightIcon={false}
          disabled={!canCreateMap}
          onClick={onCreateMap}
        >
          포지셔닝 맵 만들기
        </SolidButton>
      </div>
    </div>
  );
}

type MapEditBarProps = {
  mapText: string;
  onMapTextChange: (value: string) => void;
  onBack: () => void;
  onSave: () => void;
  className?: string;
};

function MapEditBar({
  mapText,
  onMapTextChange,
  onBack,
  onSave,
  className,
}: MapEditBarProps) {
  // 뒤로가기는 선택한 블록을 전부 해제하므로 바로 나가지 않고 먼저 확인받는다
  const [isBackConfirmOpen, setIsBackConfirmOpen] = useState(false);

  return (
    <div className={cn(barClassName, className)}>
      <BottombatItem
        icon={<ArrowUndoUpLeftIcon className="size-5" />}
        label="뒤로가기"
        onClick={() => setIsBackConfirmOpen(true)}
      />
      <Divider />
      <TextField
        className="flex-1"
        icon={false}
        value={mapText}
        onChange={(e) => onMapTextChange(e.target.value)}
        placeholder="내용을 입력하세요"
      />
      <Divider />
      <SolidButton
        size="M"
        leftIcon={false}
        rightIcon={false}
        disabled={!mapText.trim()}
        onClick={onSave}
      >
        맵 저장
      </SolidButton>
      {isBackConfirmOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
            onClick={() => setIsBackConfirmOpen(false)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <Dialog
                type="SolidButton"
                title="선택을 종료할까요?"
                description="뒤로 가면 선택한 블록이 모두 해제됩니다."
                onClose={() => setIsBackConfirmOpen(false)}
                confirmText="해제"
                onConfirm={() => {
                  setIsBackConfirmOpen(false);
                  onBack();
                }}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}

type MapEditAddBlockBarProps = {
  mapText: string;
  onMapTextChange: (value: string) => void;
  onAddBlocks: () => void;
  onSave: () => void;
  className?: string;
};

// 저장 맵 "편집" 진입 후(isEditingSavedMap) 보여주는 바 — MapEditBar와 레이아웃이 같지만
// "뒤로가기"가 아니라 "추가 블록 선택"(트렌드맵으로 돌아가 블록을 더 고른다)이라 확인
// 다이얼로그가 없다(선택을 지우는 파괴적 동작이 아니다).
function MapEditAddBlockBar({
  mapText,
  onMapTextChange,
  onAddBlocks,
  onSave,
  className,
}: MapEditAddBlockBarProps) {
  return (
    <div className={cn(barClassName, className)}>
      <BottombatItem
        icon={<ArrowUndoUpLeftIcon className="size-5" />}
        label="추가 블록 선택"
        text="추가 블록 선택"
        onClick={onAddBlocks}
      />
      <Divider />
      <TextField
        className="flex-1"
        icon={false}
        value={mapText}
        onChange={(e) => onMapTextChange(e.target.value)}
        placeholder="맵 이름을 입력해 주세요"
      />
      <Divider />
      <SolidButton size="M" leftIcon={false} rightIcon={false} onClick={onSave}>
        맵 저장
      </SolidButton>
    </div>
  );
}

type BottomBarProps = {
  /** 상위(SeedPoolPage)가 소유하는 버블 선택 개수. 최대 10개 강제는 버블 클릭 쪽 책임이다. */
  selectedCount: number;
  onClearSelection: () => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  /** 현재 뷰 타입 — URL(`view`)이 source of truth라 상위가 소유한다 */
  viewType: ViewType;
  onViewTypeChange: (viewType: ViewType) => void;
  /** 포지셔닝 맵이 열려 있는지 — 이것도 URL(`view=positioning`)에서 온다. 하위 단계만 이 컴포넌트가 가진다 */
  isPositioning: boolean;
  onPositioningChange: (isPositioning: boolean) => void;
  onCreateMap?: (mapName: string, onSuccess: () => void) => void;
  /** 맵 이름 입력 중 뒤로가기 확인 다이얼로그에서 "해제"를 누르면 호출 — 선택한 블록을 비운다 */
  onCancelMapEdit?: () => void;
  /** 「전체 보기」 클릭 — 트렌드 맵을 화면에 맞춰 재정렬 */
  onFitView?: () => void;
  /** 돋보기 버튼 클릭 — 일정 배율 확대. Alt+클릭이면 축소(onZoomOut) */
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  /** 모드(view/selection/mapEdit/mapEditAddBlock)가 바뀔 때마다 상위에 알린다 —
   * 하위 단계(맵 생성 중·저장 완료)에 따라 사이드바·캔버스를 전환하는 데 쓰인다.
   * 포지셔닝 맵 열림 여부는 URL에서 오므로 이 콜백으로 판단하지 않는다. */
  onModeChange?: (mode: BottomBarMode) => void;
  /** 입력 중인 맵 이름 — 좌측 사이드바 제목 입력란과 같은 상태를 공유한다(상위가 소유).
   * 훅 내부 상태로 두고 ref로 왕복시키면 두 입력란 사이 지연이 생겨 한글 조합이 깨진다. */
  mapText: string;
  onMapTextChange: (mapText: string) => void;
  /** 저장 맵 "편집" 중인지 — mapEditAddBlock 모드에서 이 값이 true일 때만
   * MapEditAddBlockBar를 보여준다(그 외엔 바 없이 토스트만) */
  isEditingSavedMap?: boolean;
  /** MapEditAddBlockBar의 "추가 블록 선택" 클릭 — 캔버스를 트렌드맵(버블 선택)으로 전환한다 */
  onAddBlocks?: () => void;
  /** MapEditAddBlockBar의 "맵 저장" 클릭 — 편집 내용을 실제로 커밋하고 토스트를 띄운 뒤
   * 저장 맵 탭으로 나가지 않고 상세(읽기 전용) 화면으로 돌아간다 */
  onFinishEditingSavedMap?: () => void;
  /** 우측 코멘트 패널이 열려있는지 — 코멘트 버튼 강조 표시에 쓰인다 */
  isCommentPanelOpen?: boolean;
  onCommentClick?: () => void;
  /** 우측 북마크 패널이 열려있는지 — 북마크 버튼 강조 표시에 쓰인다 */
  isBookmarkPanelOpen?: boolean;
  onBookmarkClick?: () => void;
  /** 우측 최근 본 패널이 열려있는지 — 최근 본 버튼 강조 표시에 쓰인다 */
  isRecentViewPanelOpen?: boolean;
  onRecentViewClick?: () => void;
  className?: string;
};

/** 상위가 ref로 모드를 명령할 때 쓴다(TrendMapHandle과 같은 패턴) — 사이드바·빈 캔버스의
 * "블럭 선택하기"/닫기 버튼이 이 훅 상태를 직접 모르면서도 모드를 바꿀 수 있게 한다. */
export type BottomBarHandle = {
  startSelection: () => void;
  backToView: () => void;
  backToSelection: () => void;
};

export const BottomBar = forwardRef<BottomBarHandle, BottomBarProps>(
  function BottomBar(
    {
      selectedCount,
      onClearSelection,
      currentPage,
      totalPages,
      onPageChange,
      viewType,
      onViewTypeChange,
      isPositioning,
      onPositioningChange,
      onCreateMap,
      onCancelMapEdit,
      onFitView,
      onZoomIn,
      onZoomOut,
      onModeChange,
      mapText,
      onMapTextChange,
      isEditingSavedMap = false,
      onAddBlocks,
      onFinishEditingSavedMap,
      isCommentPanelOpen = false,
      onCommentClick,
      isBookmarkPanelOpen = false,
      onBookmarkClick,
      isRecentViewPanelOpen = false,
      onRecentViewClick,
      className,
    },
    ref
  ) {
    const {
      mode,
      backToView,
      startSelection,
      backToSelection,
      startMapEdit,
      cancelMapEdit,
      handleViewTypeChange,
      handleSaveMap,
    } = useBottomBarMode({
      onViewTypeChange,
      isPositioning,
      onPositioningChange,
      onCreateMap,
      mapText,
      onMapTextChange,
      onCancelMapEdit,
    });

    // 상위가 인라인 함수를 넘겨도 매 렌더 재호출되지 않도록 최신 콜백만 ref로 들고 mode 변경 시에만 알린다
    const onModeChangeRef = useRef(onModeChange);
    useEffect(() => {
      onModeChangeRef.current = onModeChange;
    });
    useEffect(() => onModeChangeRef.current?.(mode), [mode]);
    useImperativeHandle(
      ref,
      () => ({ startSelection, backToView, backToSelection }),
      [startSelection, backToView, backToSelection]
    );

    if (mode === 'mapEdit') {
      return (
        <MapEditBar
          mapText={mapText}
          onMapTextChange={onMapTextChange}
          onBack={cancelMapEdit}
          onSave={handleSaveMap}
          className={className}
        />
      );
    }

    // 저장 완료 직후(편집 전)엔 바 없이 토스트만 보여준다(사이드바 "편집"·뒤로가기로 이어간다)
    if (mode === 'mapEditAddBlock') {
      if (!isEditingSavedMap) return null;
      return (
        <MapEditAddBlockBar
          mapText={mapText}
          onMapTextChange={onMapTextChange}
          onAddBlocks={() => onAddBlocks?.()}
          onSave={() => onFinishEditingSavedMap?.()}
          className={className}
        />
      );
    }

    if (mode === 'selection') {
      return (
        <SelectionBar
          selectedCount={selectedCount}
          onClearSelection={onClearSelection}
          onBack={backToView}
          onCreateMap={startMapEdit}
          onFitView={onFitView}
          onZoomIn={onZoomIn}
          onZoomOut={onZoomOut}
          className={className}
        />
      );
    }

    return viewType === 'trendMap' ? (
      <BubbleViewBar
        onViewTypeChange={handleViewTypeChange}
        onStartSelection={startSelection}
        onFitView={onFitView}
        onZoomIn={onZoomIn}
        onZoomOut={onZoomOut}
        isCommentPanelOpen={isCommentPanelOpen}
        onCommentClick={onCommentClick}
        isBookmarkPanelOpen={isBookmarkPanelOpen}
        onBookmarkClick={onBookmarkClick}
        isRecentViewPanelOpen={isRecentViewPanelOpen}
        onRecentViewClick={onRecentViewClick}
        className={className}
      />
    ) : (
      <ListViewBar
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
        onViewTypeChange={handleViewTypeChange}
        isCommentPanelOpen={isCommentPanelOpen}
        onCommentClick={onCommentClick}
        isBookmarkPanelOpen={isBookmarkPanelOpen}
        onBookmarkClick={onBookmarkClick}
        isRecentViewPanelOpen={isRecentViewPanelOpen}
        onRecentViewClick={onRecentViewClick}
        className={className}
      />
    );
  }
);
