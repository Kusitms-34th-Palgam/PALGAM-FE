import CloseIcon from '@/assets/icons/CloseS.svg?react';
import EditPencilLineIcon from '@/assets/icons/EditPencilLine.svg?react';
import { ChipButton } from '@/components/ChipButton';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import {
  SEED_POOL_PROPERTY_ORDER,
  SEED_POOL_PROPERTY_STYLE,
} from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import type { Link } from '@tanstack/react-router';
import { useState, type ComponentProps } from 'react';
import { PositioningMap } from './PositioningMap';
import { RecentEmptyState } from './RecentEmptyState';
import { SavedMapsEmptyState } from './SavedMapsEmptyState';
import { SelectedBlocksEmptyState } from './SelectedBlocksEmptyState';
import { SelectedItemCard } from './SelectedItemCard';

export type MapTab = 'positioningMap' | 'savedMap';
type BlockChip = 'selected' | 'recent';

export type SelectedBlockItem = {
  id: string;
  title: string;
  hashtags: string[];
  score: number;
  property: SeedPoolProperty;
};

export type SavedMapItem = { id: string } & Omit<
  ComponentProps<typeof PositioningMap>,
  'className'
>;

type BlockListProps = {
  uncheckedIds: Set<string>;
  onToggle: (id: string) => void;
};

function RecentBlockList({
  items,
  uncheckedIds,
  onToggle,
}: BlockListProps & { items: SelectedBlockItem[] }) {
  return (
    <div className="flex w-full flex-col items-start gap-1">
      {items.map((item) => (
        <SelectedItemCard
          key={item.id}
          title={item.title}
          hashtags={item.hashtags}
          score={item.score}
          property={item.property}
          showCheckbox
          checked={!uncheckedIds.has(item.id)}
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
}: BlockListProps & { items: SelectedBlockItem[] }) {
  return (
    <>
      {SEED_POOL_PROPERTY_ORDER.map((property) => {
        const groupItems = items.filter((block) => block.property === property);
        if (groupItems.length === 0) return null;

        return (
          <div
            key={property}
            className="flex w-full flex-col items-start gap-2"
          >
            <div className="flex w-full items-center justify-between px-3">
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    'size-3.75 shrink-0 rounded-xs',
                    SEED_POOL_PROPERTY_STYLE[property].base
                  )}
                />
                <p className="text-title-4 text-foreground-normal">
                  {SEED_POOL_PROPERTY_LABEL[property]}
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
                  scoreColorProperty={item.property}
                  checked={!uncheckedIds.has(item.id)}
                  onClick={() => onToggle(item.id)}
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
  /** 활성 탭이 바뀔 때마다 상위에 알린다 — 저장 맵 탭일 때 메인 캔버스를 빈 4분면 배경으로
   * 바꾸는 데 쓰인다(탭 상태 자체는 이 컴포넌트가 그대로 소유한다) */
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
};

export function PositioningMapLeftSidebar({
  onClose,
  className,
  selectedBlocks = [],
  recentBlocks = [],
  signalPath,
  savedMaps = [],
  onTabChange,
  onStartSelecting,
  isMapEditing = false,
  mapName = '',
  onMapNameChange,
}: PositioningMapLeftSidebarProps) {
  const [activeTab, setActiveTab] = useState<MapTab>('positioningMap');
  const changeTab = (tab: MapTab) => {
    setActiveTab(tab);
    onTabChange?.(tab);
  };
  const [activeChip, setActiveChip] = useState<BlockChip>('selected');
  const [uncheckedIds, setUncheckedIds] = useState<Set<string>>(new Set());
  const isSavedMapTab = !isMapEditing && activeTab === 'savedMap';
  const isRecentChip = !isMapEditing && activeChip === 'recent';
  const hasBlocks = isSavedMapTab
    ? savedMaps.length > 0
    : isRecentChip
      ? recentBlocks.length > 0
      : selectedBlocks.length > 0;

  const toggleChecked = (id: string) => {
    setUncheckedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div
      className={cn(
        'bg-background-normal border-background-secondary flex h-full w-109.5 flex-col border-x p-5',
        className
      )}
    >
      {isMapEditing ? (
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
            <SavedMapsEmptyState onStartSelecting={onStartSelecting} />
          )
        ) : hasBlocks ? (
          isRecentChip ? (
            <RecentBlockList
              items={recentBlocks}
              uncheckedIds={uncheckedIds}
              onToggle={toggleChecked}
            />
          ) : (
            <SelectedBlockGroups
              items={selectedBlocks}
              uncheckedIds={uncheckedIds}
              onToggle={toggleChecked}
            />
          )
        ) : isRecentChip ? (
          <RecentEmptyState signalPath={signalPath} />
        ) : (
          <SelectedBlocksEmptyState />
        )}
      </div>

      {isMapEditing && (
        <p className="text-body-4 text-foreground-secondary-lighter">
          체크 해제 시, 맵 저장 대상에서 제외됩니다
        </p>
      )}
    </div>
  );
}
