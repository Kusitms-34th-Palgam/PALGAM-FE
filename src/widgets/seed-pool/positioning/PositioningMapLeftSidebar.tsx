import ChevronLeftIcon from '@/assets/icons/ChevronLeftM.svg?react';
import CloseIcon from '@/assets/icons/CloseS.svg?react';
import EditPencilLineIcon from '@/assets/icons/EditPencilLine.svg?react';
import { ChipButton } from '@/components/ChipButton';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import {
  BUSINESS_DIVISION_ORDER,
  BUSINESS_DIVISION_STYLE,
} from '@/constants/businessDivisionStyle';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import type { Link } from '@tanstack/react-router';
import { useState, type ComponentProps } from 'react';
import { PositioningMap } from './PositioningMap';
import { RecentEmptyState } from './RecentEmptyState';
import { SavedMapsEmptyState } from './SavedMapsEmptyState';
import { SelectedBlocksEmptyState } from './SelectedBlocksEmptyState';
import { SavedMapHeader } from './SavedMapHeader';
import { SelectedItemCard } from './SelectedItemCard';

export type MapTab = 'positioningMap' | 'savedMap';
type BlockChip = 'selected' | 'recent';

export type SelectedBlockItem = {
  id: number;
  title: string;
  hashtags: string[];
  score: number | null;
  businessDivision: BusinessDivision;
};

export type SavedMapItem = { id: string } & Omit<
  ComponentProps<typeof PositioningMap>,
  'className'
>;

type BlockListProps = {
  uncheckedIds: Set<number>;
  onToggle: (id: number) => void;
  /** 저장 완료 상태에선 체크박스를 숨기고 토글도 막는다 */
  readOnly?: boolean;
};

function RecentBlockList({
  items,
  selectedIds,
  onToggle,
}: {
  items: SelectedBlockItem[];
  selectedIds: Set<number>;
  onToggle: (id: number) => void;
}) {
  return (
    <div className="flex w-full flex-col items-start gap-1">
      {items.map((item) => (
        <SelectedItemCard
          key={item.id}
          title={item.title}
          hashtags={item.hashtags}
          score={item.score}
          businessDivision={item.businessDivision}
          showCheckbox
          checked={selectedIds.has(item.id)}
          onClick={() => onToggle(item.id)}
        />
      ))}
    </div>
  );
}

function SelectedBlockGroups({
  items,
  uncheckedIds,
  onToggle,
  readOnly = false,
  selectedBlockId,
}: BlockListProps & {
  items: SelectedBlockItem[];
  /** 캔버스에서 상세 패널이 열려 있는 블록 id - 해당 카드 강조(읽기 전용, 클릭으로는 안 연다) */
  selectedBlockId?: number | null;
}) {
  return (
    <>
      {BUSINESS_DIVISION_ORDER.map((businessDivision) => {
        const groupItems = items.filter(
          (block) => block.businessDivision === businessDivision
        );
        if (groupItems.length === 0) return null;

        return (
          <div
            key={businessDivision}
            className="flex w-full flex-col items-start gap-2"
          >
            <div className="flex w-full items-center justify-between px-3">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'size-3.75 shrink-0 rounded-xs',
                    BUSINESS_DIVISION_STYLE[businessDivision].base
                  )}
                />
                <p className="text-title-4 text-foreground-normal">
                  {BUSINESS_DIVISION_LABELS[businessDivision]}
                </p>
              </div>
              <p className="text-body-4 text-foreground-tetiary">
                {groupItems.length}개
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-1">
              {groupItems.map((item) => (
                <SelectedItemCard
                  key={item.id}
                  title={item.title}
                  hashtags={item.hashtags}
                  score={item.score}
                  scoreColorDivision={item.businessDivision}
                  showCheckbox={!readOnly}
                  checked={!uncheckedIds.has(item.id)}
                  selected={readOnly && item.id === selectedBlockId}
                  onClick={readOnly ? undefined : () => onToggle(item.id)}
                />
              ))}
            </div>
          </div>
        );
      })}
    </>
  );
}

type PositioningMapLeftSidebarProps = {
  onClose?: () => void;
  className?: string;
  selectedBlocks?: SelectedBlockItem[];
  /** 최신순으로 정렬된 배열을 그대로 렌더한다 (정렬은 호출부 책임) */
  recentBlocks?: SelectedBlockItem[];
  /** "최근 본" 탭이 비어 있을 때 노출되는 "시그널 확인하기" 버튼의 이동 경로 */
  signalPath: ComponentProps<typeof Link>['to'];
  /** "저장 맵" 탭에 나열할, 사용자가 저장한 포지셔닝 맵 묶음 목록 */
  savedMaps?: SavedMapItem[];
  /** 활성 탭 — URL(`tab`)이 source of truth라 상위가 소유한다 */
  activeTab?: MapTab;
  /** 탭을 바꾸고 싶을 때 상위에 요청한다 — 저장 맵 탭일 때 메인 캔버스를 빈 4분면 배경으로
   * 바꾸는 데도 상위가 이 값을 쓴다 */
  onTabChange?: (tab: MapTab) => void;
  /** 저장 맵이 없을 때 "블럭 선택하기" 클릭 — 포지셔닝 맵 선택 모드를 시작한다 */
  onStartSelecting?: () => void;
  /** 포지셔닝 맵 생성(저장) 모드 — true면 탭·칩 헤더 대신 맵 이름 입력 미리보기와 하단
   * 안내 문구를 보여주고, 항상 선택 블럭 그룹 리스트만 표시한다 */
  isMapEditing?: boolean;
  /** 하단바(MapEditBar)에 입력 중인 맵 이름 — 사이드바 제목 입력란과 값을 공유한다 */
  mapName?: string;
  /** 사이드바 제목 입력란에서 수정 시 — 하단바(MapEditBar)의 맵 이름을 함께 갱신한다 */
  onMapNameChange?: (value: string) => void;
  /** 맵 저장 완료 상태 — 체크박스·안내 문구를 숨기고 제목을 읽기 전용 헤더("편집" 버튼 포함)로 바꾼다.
   * isMapEditing과 함께 true여야 한다. 체크 해제된 블록은 목록에서도 제외한다. */
  isMapSaved?: boolean;
  /** 저장 완료 헤더의 "편집" 클릭 */
  onEditClick?: () => void;
  /** 저장 완료 헤더에서 "편집"을 눌러 기존 저장 맵을 다시 수정하는 중 — isMapSaved는 false로
   * 내려와 체크박스·입력란이 열리지만, mapEdit(최초 저장 전)과 달리 뒤로가기 버튼이 필요해
   * 별도 헤더로 렌더한다. 뒤로가기(onClose)를 누르면 상위가 변경분을 실제로 저장한다. */
  isEditingSavedMap?: boolean;
  /** 체크 해제된 블록 id 집합이 바뀔 때마다 상위에 알린다 — 저장 시 제외 대상 계산에 쓰인다 */
  onUncheckedIdsChange?: (ids: Set<number>) => void;
  /** 선택 모드(맵 생성 전)에서 체크 토글 — 체크 상태를 따로 두지 않고 블록 선택 자체를 토글한다.
   * "최근 본" 칩은 이 선택에 담긴 블록만 체크로 표시한다 */
  onBlockToggle?: (id: number) => void;
  /** 캔버스에서 상세 패널이 열려 있는 블록 id — 저장 완료 상태에서 같은 블록의 카드를 강조한다
   * (읽기 전용 — 카드 클릭으로 상세 패널을 열지는 않는다) */
  selectedBlockId?: number | null;
};

export function PositioningMapLeftSidebar({
  onClose,
  className,
  selectedBlocks = [],
  recentBlocks = [],
  signalPath,
  savedMaps = [],
  activeTab = 'positioningMap',
  onTabChange,
  onStartSelecting,
  isMapEditing = false,
  mapName = '',
  onMapNameChange,
  isMapSaved = false,
  onEditClick,
  isEditingSavedMap = false,
  onUncheckedIdsChange,
  onBlockToggle,
  selectedBlockId,
}: PositioningMapLeftSidebarProps) {
  const changeTab = (tab: MapTab) => onTabChange?.(tab);
  const [activeChip, setActiveChip] = useState<BlockChip>('selected');
  const [uncheckedIds, setUncheckedIds] = useState<Set<number>>(new Set());
  const isSavedMapTab = !isMapEditing && activeTab === 'savedMap';
  const isRecentChip = !isMapEditing && activeChip === 'recent';
  const hasBlocks = isSavedMapTab
    ? savedMaps.length > 0
    : isRecentChip
      ? recentBlocks.length > 0
      : selectedBlocks.length > 0;

  const toggleChecked = (id: number) => {
    const next = new Set(uncheckedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setUncheckedIds(next);
    onUncheckedIdsChange?.(next);
  };

  return (
    <div
      className={cn(
        'bg-background-normal border-background-secondary flex h-full w-109.5 flex-col border-x p-5',
        className
      )}
    >
      {isMapSaved ? (
        <SavedMapHeader
          title={mapName}
          onBack={onClose}
          onEditClick={onEditClick}
        />
      ) : isEditingSavedMap ? (
        <div className="flex w-full items-center gap-1.25 pt-3 pb-2.5">
          <button
            type="button"
            aria-label="뒤로가기"
            onClick={onClose}
            className="text-foreground-normal size-6 shrink-0 hover:cursor-pointer"
          >
            <ChevronLeftIcon className="size-full" />
          </button>
          <label className="border-background-tetiary flex flex-1 items-center gap-0.75 border-b pb-0.5">
            <input
              value={mapName}
              onChange={(e) => onMapNameChange?.(e.target.value)}
              placeholder="맵 이름을 입력해 주세요"
              className="text-title-1 text-foreground-normal placeholder:text-foreground-tetiary min-w-0 flex-1 bg-transparent outline-none"
            />
            <EditPencilLineIcon
              aria-hidden="true"
              className="text-foreground-tetiary size-6 shrink-0"
            />
          </label>
        </div>
      ) : isMapEditing ? (
        <div className="flex w-full items-center justify-between pt-3 pb-2.5">
          <label className="border-background-tetiary flex flex-1 items-center gap-0.75 border-b pb-0.5">
            <input
              value={mapName}
              onChange={(e) => onMapNameChange?.(e.target.value)}
              placeholder="맵 이름을 입력해 주세요"
              className="text-title-1 text-foreground-normal placeholder:text-foreground-tetiary min-w-0 flex-1 bg-transparent outline-none"
            />
            <EditPencilLineIcon
              aria-hidden="true"
              className="text-foreground-tetiary size-6 shrink-0"
            />
          </label>
        </div>
      ) : (
        <div className="flex w-full flex-col gap-0.75">
          <div className="flex w-full items-center justify-between py-3">
            <div className="text-title-1 flex items-center gap-1">
              <button
                type="button"
                onClick={() => changeTab('positioningMap')}
                className={cn(
                  'hover:cursor-pointer',
                  activeTab === 'positioningMap'
                    ? 'text-foreground-normal'
                    : 'text-foreground-tetiary'
                )}
              >
                포지셔닝 맵
              </button>
              <span className="text-foreground-tetiary">|</span>
              <button
                type="button"
                onClick={() => changeTab('savedMap')}
                className={cn(
                  'hover:cursor-pointer',
                  activeTab === 'savedMap'
                    ? 'text-foreground-normal'
                    : 'text-foreground-tetiary'
                )}
              >
                저장 맵
              </button>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="hover:cursor-pointer"
            >
              <CloseIcon className="text-foreground-normal size-4" />
            </button>
          </div>

          {activeTab === 'positioningMap' && (
            <div className="flex w-full items-center gap-2">
              <ChipButton
                size="M"
                selected={activeChip === 'selected'}
                onClick={() => setActiveChip('selected')}
              >
                선택 블럭
              </ChipButton>
              <ChipButton
                size="M"
                selected={activeChip === 'recent'}
                onClick={() => setActiveChip('recent')}
              >
                최근 본
              </ChipButton>
            </div>
          )}

          {isSavedMapTab && (
            <p className="text-body-5 text-foreground-tetiary">
              총 {savedMaps.length}개
            </p>
          )}
        </div>
      )}

      <div
        className={cn(
          'flex w-full flex-1 flex-col overflow-y-auto',
          hasBlocks ? 'items-start gap-4 py-3' : 'items-center justify-center'
        )}
      >
        {isSavedMapTab ? (
          hasBlocks ? (
            <div className="flex w-full flex-col items-start gap-3">
              {savedMaps.map(({ id, ...item }) => (
                <PositioningMap key={id} {...item} />
              ))}
            </div>
          ) : (
            <SavedMapsEmptyState
              onStartSelecting={() => {
                changeTab('positioningMap');
                onStartSelecting?.();
              }}
            />
          )
        ) : hasBlocks ? (
          isRecentChip ? (
            <RecentBlockList
              items={recentBlocks}
              selectedIds={new Set(selectedBlocks.map((block) => block.id))}
              onToggle={(id) => onBlockToggle?.(id)}
            />
          ) : (
            <SelectedBlockGroups
              items={
                isMapSaved
                  ? selectedBlocks.filter(
                      (block) => !uncheckedIds.has(block.id)
                    )
                  : selectedBlocks
              }
              uncheckedIds={uncheckedIds}
              onToggle={
                isMapEditing ? toggleChecked : (id) => onBlockToggle?.(id)
              }
              readOnly={isMapSaved}
              selectedBlockId={selectedBlockId}
            />
          )
        ) : isRecentChip ? (
          <RecentEmptyState signalPath={signalPath} />
        ) : (
          <SelectedBlocksEmptyState />
        )}
      </div>

      {isMapEditing && !isMapSaved && (
        <p className="text-body-4 text-foreground-secondary-lighter text-center">
          체크 해제 시, 맵 저장 대상에서 제외됩니다
        </p>
      )}
    </div>
  );
}
