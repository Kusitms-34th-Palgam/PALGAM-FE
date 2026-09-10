import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import type { Seed } from '@/types/seed-pool/seed';

export type BusinessView = {
  unit: SeedPoolCategory;
  seeds: Seed[];
  // null이면 전체 표시, 배열이면 그 품목 블록만 남기고 나머지는 그 자리에서 숨김
  visibleProducts: string[] | null;
  // 현재 화면에 보이는 블록 수 (품목 필터 반영)
  visibleCount: number;
};

// 사이드바 선택 → 사업부 뷰. 선택이 없으면 null(전체 트렌드). 사업부는 단일 선택이 보장된다.
export function resolveBusinessView(
  selectedIds: string[],
  seeds: Seed[]
): BusinessView | null {
  if (selectedIds.length === 0) return null;
  const selected = new Set(selectedIds);

  const unit = SEED_POOL_CATEGORIES.find((category) =>
    category.children.length > 0
      ? category.children.some((child) => selected.has(child.id))
      : selected.has(category.id)
  );
  if (!unit) return null;

  const unitSeeds = seeds.filter((seed) => seed.category === unit.id);

  const selectedChildren = unit.children.filter((child) =>
    selected.has(child.id)
  );
  const allSelected =
    unit.children.length === 0 ||
    selectedChildren.length === unit.children.length;
  // 품목 필터는 child.label ↔ seed.product 문자열 일치로 건다. 목 데이터가 label에서
  // product를 만들어 성립하는 것 — API 계약(§3) 확정 시 id 매칭으로 바꿔야 한다.
  const visibleProducts = allSelected
    ? null
    : selectedChildren.map((child) => child.label);

  return {
    unit,
    seeds: unitSeeds,
    visibleProducts,
    visibleCount: visibleProducts
      ? unitSeeds.filter((seed) => visibleProducts.includes(seed.product))
          .length
      : unitSeeds.length,
  };
}
