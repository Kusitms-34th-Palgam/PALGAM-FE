import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import type { Seed } from '@/types/seed-pool/seed';

export type BusinessView = {
  unit: SeedPoolCategory;
  seeds: Seed[];
  // null이면 전체 표시, 배열이면 그 품목 블록만 남기고 나머지는 그 자리에서 숨김
  visibleProducts: string[] | null;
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

  return { unit, seeds: unitSeeds, visibleProducts };
}

// 현재 화면에 실제로 보이는 블록 수 (품목 필터 + LG 연관성 필터 모두 반영).
// resolveBusinessView와 분리한 이유: 배치(packSeedPool) 입력인 view.seeds는
// LG 연관성 필터가 바뀌어도 재생성되면 안 되므로(§7.3 — 배치는 바꾸지 않는다),
// 이 개수 계산은 별도 useMemo로 걸어 배치 재계산과 무관하게 둔다.
export function countVisibleSeeds(
  seeds: Seed[],
  visibleProducts: string[] | null,
  visibleProperties: SeedPoolProperty[]
): number {
  return seeds.filter(
    (seed) =>
      (visibleProducts == null || visibleProducts.includes(seed.product)) &&
      visibleProperties.includes(seed.property)
  ).length;
}
