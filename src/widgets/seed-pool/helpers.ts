import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import type { Seed } from '@/types/seed-pool/seed';

export type BusinessView = {
  unit: SeedPoolCategory;
  seeds: Seed[];
};

// 사이드바 선택 → 사업부 뷰. 선택이 없으면 null(전체 트렌드). 사업부는 단일 선택이 보장된다.
export function resolveBusinessView(
  selectedIds: string[],
  seeds: Seed[]
): BusinessView | null {
  if (selectedIds.length === 0) return null;
  const selected = new Set(selectedIds);

  const unit = SEED_POOL_CATEGORIES.find((category) =>
    selected.has(category.id)
  );
  if (!unit) return null;

  return {
    unit,
    seeds: seeds.filter((seed) => seed.category === unit.id),
  };
}
