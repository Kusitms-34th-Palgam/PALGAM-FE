import CloseIcon from '@/assets/icons/CloseS.svg?react';
import PositioningMapIcon from '@/assets/icons/PositioningMapM.svg?react';
import SearchMagnifyingIcon from '@/assets/icons/SearchMagnifyingL.svg?react';
import { ChipButton } from '@/components/ChipButton';
import { SolidButton } from '@/components/SolidButton';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import {
  SEED_POOL_PROPERTY_ORDER,
  SEED_POOL_PROPERTY_STYLE,
} from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import { Link, useNavigate } from '@tanstack/react-router';
import { useState, type ComponentProps } from 'react';
import { PositioningMap } from './PositioningMap';
import { SelectedItemCard } from './SelectedItemCard';

type MapTab = 'positioningMap' | 'savedMap';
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

function RecentEmptyState({
  signalPath,
}: {
  signalPath: ComponentProps<typeof Link>['to'];
}) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center gap-4">
      <SearchMagnifyingIcon className="text-foreground-tetiary size-13" />
      <div className="text-foreground-tetiary flex flex-col items-center gap-3 text-center">
        <p className="text-title-2">시드풀에서 더 확인해 볼까요?</p>
        <p className="text-body-4">
          최근 본 블럭이 없습니다.
          <br />
          시드풀에서 시그널을 더 확인하거나
          <br />
          포지셔닝 맵을 먼저 살펴보실 수 있습니다.
        </p>
      </div>
      <SolidButton
        variant="secondary"
        size="M"
        leftIcon={false}
        className="text-foreground-secondary-lighter"
        onClick={() => navigate({ to: signalPath })}
      >
        시그널 확인하기
      </SolidButton>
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
};

export function PositioningMapLeftSidebar({
  onClose,
  className,
  selectedBlocks = [],
  recentBlocks = [],
  signalPath,
  savedMaps = [],
}: PositioningMapLeftSidebarProps) {
  const [activeTab, setActiveTab] = useState<MapTab>('positioningMap');
  const [activeChip, setActiveChip] = useState<BlockChip>('selected');
  const [uncheckedIds, setUncheckedIds] = useState<Set<string>>(new Set());
  const isSavedMapTab = activeTab === 'savedMap';
  const isRecentChip = activeChip === 'recent';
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
      <div className="flex w-full flex-col gap-0.75">
        <div className="flex w-full items-center justify-between py-3">
          <div className="text-title-1 flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('positioningMap')}
              className={
                activeTab === 'positioningMap'
                  ? 'text-foreground-normal'
                  : 'text-foreground-tetiary'
              }
            >
              포지셔닝 맵
            </button>
            <span className="text-foreground-tetiary">|</span>
            <button
              type="button"
              onClick={() => setActiveTab('savedMap')}
              className={
                activeTab === 'savedMap'
                  ? 'text-foreground-normal'
                  : 'text-foreground-tetiary'
              }
            >
              저장 맵
            </button>
          </div>
          <button type="button" onClick={onClose}>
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

      <div
        className={cn(
          'flex w-full flex-1 flex-col overflow-y-auto',
          hasBlocks ? 'items-start gap-4 py-3' : 'items-center justify-center'
        )}
      >
        {isSavedMapTab ? (
          hasBlocks && (
            <div className="flex w-full flex-col items-start gap-3">
              {savedMaps.map(({ id, ...item }) => (
                <PositioningMap key={id} {...item} />
              ))}
            </div>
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
          <div className="flex flex-col items-center gap-4">
            <PositioningMapIcon className="text-foreground-tetiary size-13" />
            <div className="text-foreground-tetiary flex flex-col items-center gap-3 text-center">
              <p className="text-title-2">블록을 선택해 주세요.</p>
              <p className="text-body-4">
                오른쪽 보드에서 2~10개의 블록을 선택해
                <br />
                포지셔닝 맵을 만들 수 있습니다.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
