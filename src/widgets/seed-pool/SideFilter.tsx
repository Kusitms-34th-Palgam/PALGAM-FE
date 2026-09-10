import { useEffect, useState } from 'react';
import ListSIcon from '@/assets/icons/ListS.svg?react';
import WindowSidebarMIcon from '@/assets/icons/WindowSidebarM.svg?react';
import { FilterItem } from '@/components/FilterItem';
import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import { cn } from '@/utils/cn';

type SideFilterProps = {
  /** Size=S 항목의 뱃지 카운트. 실제 API 연동 전까지 상위 컴포넌트가 값을 채워 넣는다. */
  counts?: Record<string, number>;
  /** 체크된 항목 id 목록이 바뀔 때마다 상위 컴포넌트에 알림 */
  onSelectedIdsChange?: (selectedIds: string[]) => void;
};

export function SideFilter({
  counts = {},
  onSelectedIdsChange,
}: SideFilterProps) {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [expandedIds, setExpandedIds] = useState<Set<string>>(new Set());

  const isCategorySelected = (category: SeedPoolCategory) =>
    category.children.length > 0
      ? category.children.every((child) => selectedIds.has(child.id))
      : selectedIds.has(category.id);

  useEffect(() => {
    onSelectedIdsChange?.(Array.from(selectedIds));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedIds]);

  // 사업부는 단일 선택 — 새로 켜는 항목이 다른 사업부 소속이면 이전 선택을 비운다
  const toggleCategory = (category: SeedPoolCategory, next: boolean) => {
    const ids =
      category.children.length > 0
        ? category.children.map((child) => child.id)
        : [category.id];

    setSelectedIds((prev) => {
      if (next) return new Set(ids);
      const updated = new Set(prev);
      ids.forEach((id) => updated.delete(id));
      return updated;
    });
  };

  const toggleChild = (childId: string, next: boolean) => {
    setSelectedIds((prev) => {
      const updated = new Set(prev);
      if (next) {
        const owner = SEED_POOL_CATEGORIES.find((category) =>
          category.children.some((child) => child.id === childId)
        );
        const siblingIds = new Set(owner?.children.map((child) => child.id));
        for (const id of updated) {
          if (!siblingIds.has(id)) updated.delete(id);
        }
        updated.add(childId);
      } else {
        updated.delete(childId);
      }
      return updated;
    });
  };

  const toggleExpanded = (categoryId: string) => {
    setExpandedIds((prev) => {
      const updated = new Set(prev);
      if (updated.has(categoryId)) {
        updated.delete(categoryId);
      } else {
        updated.add(categoryId);
      }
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
      <div className="flex w-full flex-1 scrollbar-none flex-col gap-3 overflow-y-auto">
        {SEED_POOL_CATEGORIES.map((category) => (
          <div key={category.id} className="flex w-full flex-col items-start">
            <FilterItem
              size="M"
              text={category.label}
              selected={isCategorySelected(category)}
              expanded={expandedIds.has(category.id)}
              onSelectedChange={(next) => toggleCategory(category, next)}
              onExpandedChange={() => toggleExpanded(category.id)}
            />
            <div
              inert={!expandedIds.has(category.id)}
              className={cn(
                'grid w-full transition-[grid-template-rows] duration-200 ease-in-out',
                expandedIds.has(category.id)
                  ? 'grid-rows-[1fr]'
                  : 'grid-rows-[0fr]'
              )}
            >
              <div className="flex flex-col overflow-hidden">
                {category.children.map((child) => (
                  <FilterItem
                    key={child.id}
                    size="S"
                    text={child.label}
                    count={counts[child.id]}
                    selected={selectedIds.has(child.id)}
                    onSelectedChange={(next) => toggleChild(child.id, next)}
                  />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
