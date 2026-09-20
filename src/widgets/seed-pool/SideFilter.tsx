import { useEffect, useState } from 'react';
import ListSIcon from '@/assets/icons/ListS.svg?react';
import WindowSidebarMIcon from '@/assets/icons/WindowSidebarM.svg?react';
import { ChipButton } from '@/components/ChipButton';
import { FilterItem } from '@/components/FilterItem';
import { MEGATRENDS } from '@/constants/megatrends';
import { SEED_POOL_CATEGORIES } from '@/constants/seedPoolCategories';

type SideFilterTab = 'category' | 'megatrend';

const CATEGORY_IDS = new Set<string>(
  SEED_POOL_CATEGORIES.map((category) => category.id)
);

type SideFilterProps = {
  /** 메가트렌드(Size=S) 항목의 뱃지 카운트. 실제 API 연동 전까지 상위 컴포넌트가 값을 채워 넣는다. */
  counts?: Record<string, number>;
  /** 체크된 항목 id 목록이 바뀔 때마다 상위 컴포넌트에 알림 */
  onSelectedIdsChange?: (selectedIds: string[]) => void;
};

export function SideFilter({
  counts = {},
  onSelectedIdsChange,
}: SideFilterProps) {
  const [activeTab, setActiveTab] = useState<SideFilterTab>('category');
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    onSelectedIdsChange?.(Array.from(selectedIds));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIds]);

  // 사업부는 단일 선택 — 새로 켜는 사업부가 있으면 기존 사업부 선택만 비우고 메가트렌드 선택은 그대로 둔다
  const toggleCategory = (categoryId: string, next: boolean) => {
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      for (const id of updated) {
        if (CATEGORY_IDS.has(id)) updated.delete(id);
      }
      if (next) updated.add(categoryId);
      return updated;
    });
  };

  const toggleMegatrend = (megatrendId: string, next: boolean) => {
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      if (next) updated.add(megatrendId);
      else updated.delete(megatrendId);
      return updated;
    });
  };

  return (
    <div className="bg-background-normal border-border-secondary flex h-full w-[220px] flex-col gap-6 border-x px-5 py-4">
      <div className="flex h-[22px] w-full items-center justify-between">
        <div className="flex items-center gap-1">
          <ListSIcon aria-hidden="true" className="size-4 text-gray-500" />
          <p className="text-title-5 text-foreground-secondary">카테고리</p>
        </div>
        <button type="button" aria-label="사이드바 토글">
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
            onClick={() => setActiveTab('category')}
          >
            사업부
          </ChipButton>
          <ChipButton
            size="XS"
            selected={activeTab === 'megatrend'}
            onClick={() => setActiveTab('megatrend')}
          >
            메가트렌드
          </ChipButton>
        </div>
        <div className="flex w-full flex-1 scrollbar-none flex-col gap-3 overflow-y-auto">
          {activeTab === 'category'
            ? SEED_POOL_CATEGORIES.map((category) => (
                <FilterItem
                  key={category.id}
                  size="M"
                  text={category.label}
                  selected={selectedIds.has(category.id)}
                  onSelectedChange={(next) => toggleCategory(category.id, next)}
                />
              ))
            : MEGATRENDS.map((megatrend) => (
                <FilterItem
                  key={megatrend.id}
                  size="S"
                  text={megatrend.label}
                  count={counts[megatrend.id]}
                  selected={selectedIds.has(megatrend.id)}
                  onSelectedChange={(next) =>
                    toggleMegatrend(megatrend.id, next)
                  }
                />
              ))}
        </div>
      </div>
    </div>
  );
}
