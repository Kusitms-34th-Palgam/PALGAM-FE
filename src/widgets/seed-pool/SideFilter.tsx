import { useState } from 'react';
import ListSIcon from '@/assets/icons/ListS.svg?react';
import WindowSidebarMIcon from '@/assets/icons/WindowSidebarM.svg?react';
import { ChipButton } from '@/components/ChipButton';
import { FilterItem } from '@/components/FilterItem';
import { SEED_POOL_CATEGORIES } from '@/constants/seedPoolCategories';
import type { BusinessDivision } from '@/types/businessDivision';
import type { Megatrend } from '@/types/megatrend/megatrend';
import type { ViewType } from '@/types/seed-pool/viewType';
import { cn } from '@/utils/cn';
import { MegatrendListSkeleton } from '@/widgets/seed-pool/skeleton/MegatrendListSkeleton';

type SideFilterTab = 'category' | 'megatrend';

type SideFilterProps = {
  /** 메가트렌드 탭에 보여줄 목록 (GET /megatrend, sortOrder 순). 로딩 중엔 비어 있다 */
  megatrends?: Megatrend[];
  /** 메가트렌드 목록을 불러오는 중이면 목록 자리에 스켈레톤을 보여준다 */
  isLoading?: boolean;
  /** 메가트렌드 목록 조회가 실패했으면 목록 자리에 안내 문구를 보여준다 */
  isError?: boolean;
  /** 메가트렌드(Size=S) 항목의 뱃지 카운트. 키는 메가트렌드 id이며 상위 컴포넌트가 값을 채워 넣는다. */
  counts?: Record<number, number>;
  /** 선택된 사업부 (URL `cat`이 source of truth). 없으면 전체 트렌드 */
  selectedCategoryId?: BusinessDivision;
  /** 사업부 선택이 바뀔 때 알림. 해제하면 undefined */
  onCategoryChange?: (categoryId?: BusinessDivision) => void;
  /** 선택된 메가트렌드 (URL `mt`이 source of truth). 없으면 선택 없음 */
  selectedMegatrendId?: string;
  /** 메가트렌드 선택이 바뀔 때 알림. 해제하면 undefined */
  onMegatrendChange?: (megatrendId?: string) => void;
  /** 현재 뷰. 리스트 뷰는 배경이 흰색이라 접힌 상태에서도 흰 배경을 유지해야 부모의 회색 배경이 비치지 않는다 */
  viewType?: ViewType;
};

export function SideFilter({
  megatrends = [],
  isLoading = false,
  isError = false,
  counts = {},
  selectedCategoryId,
  onCategoryChange,
  selectedMegatrendId,
  onMegatrendChange,
  viewType,
}: SideFilterProps) {
  // 기본은 사업부 탭에 아무것도 체크하지 않은 상태(= 전체 트렌드). 선택이 URL에 있으면 그 탭을 연다
  const selectionTab: SideFilterTab | undefined = selectedCategoryId
    ? 'category'
    : selectedMegatrendId
      ? 'megatrend'
      : undefined;
  const [activeTab, setActiveTab] = useState<SideFilterTab>(
    selectionTab ?? 'category'
  );
  const [isExpanded, setIsExpanded] = useState(true);
  // 뒤로가기 등으로 선택이 바뀌면 그 선택이 있는 탭으로 따라간다. 선택이 해제될 땐 보던 탭을 유지한다
  const [prevSelectionTab, setPrevSelectionTab] = useState(selectionTab);
  if (prevSelectionTab !== selectionTab) {
    setPrevSelectionTab(selectionTab);
    if (selectionTab) setActiveTab(selectionTab);
  }

  // 탭은 뷰 모드다 — 다른 탭으로 넘어가면 이전 탭의 선택을 해제해 화면과 URL이 어긋나지 않게 한다
  const selectTab = (tab: SideFilterTab) => {
    setActiveTab(tab);
    if (tab === 'category' && selectedMegatrendId)
      onMegatrendChange?.(undefined);
    if (tab === 'megatrend' && selectedCategoryId)
      onCategoryChange?.(undefined);
  };

  // 사업부·메가트렌드 모두 단일 선택 — 다른 항목을 켜면 URL 값이 그대로 교체된다
  const toggleCategory = (categoryId: BusinessDivision, next: boolean) =>
    onCategoryChange?.(next ? categoryId : undefined);

  const toggleMegatrend = (megatrendId: string, next: boolean) =>
    onMegatrendChange?.(next ? megatrendId : undefined);

  if (!isExpanded) {
    return (
      <div
        className={cn(
          'relative z-10 flex flex-col items-end py-5 pl-5',
          viewType === 'list' && 'bg-background-normal'
        )}
      >
        <button
          type="button"
          aria-label="사이드바 펼치기"
          onClick={() => setIsExpanded(true)}
          className="bg-background-normal flex w-13.5 flex-col items-center justify-center rounded-lg p-4 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)] hover:cursor-pointer"
        >
          <ListSIcon
            aria-hidden="true"
            className="text-foreground-normal size-5"
          />
        </button>
      </div>
    );
  }

  return (
    <div className="bg-background-normal border-border-secondary flex h-full w-[220px] flex-col gap-6 border-x px-5 py-4">
      <div className="flex h-[22px] w-full items-center justify-between">
        <div className="flex items-center gap-1">
          <ListSIcon aria-hidden="true" className="size-4 text-gray-500" />
          <p className="text-title-5 text-foreground-secondary">카테고리</p>
        </div>
        <button
          type="button"
          aria-label="사이드바 접기"
          onClick={() => setIsExpanded(false)}
          className="hover:cursor-pointer"
        >
          <WindowSidebarMIcon
            aria-hidden="true"
            className="text-foreground-secondary size-5"
          />
        </button>
      </div>
      <div className="flex w-full flex-1 flex-col gap-3 overflow-hidden">
        <div className="flex w-full items-center gap-2">
          <ChipButton
            size="XS"
            selected={activeTab === 'category'}
            onClick={() => selectTab('category')}
          >
            사업부
          </ChipButton>
          <ChipButton
            size="XS"
            selected={activeTab === 'megatrend'}
            onClick={() => selectTab('megatrend')}
          >
            메가트렌드
          </ChipButton>
        </div>
        <div className="flex w-full flex-1 scrollbar-none flex-col gap-3 overflow-y-auto">
          {activeTab === 'category' ? (
            SEED_POOL_CATEGORIES.map((category) => (
              <FilterItem
                key={category.id}
                size="M"
                text={category.label}
                selected={selectedCategoryId === category.id}
                onSelectedChange={(next) => toggleCategory(category.id, next)}
              />
            ))
          ) : isLoading ? (
            <MegatrendListSkeleton />
          ) : isError ? (
            <p className="text-body-4 text-foreground-secondary m-auto text-center">
              불러오지 못했습니다
            </p>
          ) : (
            megatrends.map(({ id, name }) => (
              <FilterItem
                key={id}
                size="S"
                text={name}
                count={counts[id]}
                selected={selectedMegatrendId === String(id)}
                onSelectedChange={(next) => toggleMegatrend(String(id), next)}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}
