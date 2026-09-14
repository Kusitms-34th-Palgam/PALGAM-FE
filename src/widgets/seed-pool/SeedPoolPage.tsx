import { useMemo, useRef, useState } from 'react';
import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';
import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { BottomBar } from './BottomBar';
import { FilterBar } from './FilterBar';
import { countVisibleSeeds, resolveBusinessView } from './helpers';
import { SideFilter } from './SideFilter';
import { TrendMap, type TrendMapHandle } from './TrendMap';

// ponytail: 목 데이터 직접 import — API 계약(§3) 확정 시 hooks/queries로 교체

export function SeedPoolPage() {
  const [selectedCount, setSelectedCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedProperties, setSelectedProperties] = useState<
    SeedPoolProperty[]
  >(SEED_POOL_PROPERTY_ORDER);
  const mapRef = useRef<TrendMapHandle>(null);

  // packSeedPool은 초선형이라 페이지네이션·카운트 리렌더마다 다시 돌지 않게 memo한다
  const view = useMemo(
    () => resolveBusinessView(selectedIds, SEED_POOL_MOCK_SEEDS),
    [selectedIds]
  );
  const visibleCount = useMemo(
    () =>
      view
        ? countVisibleSeeds(
            view.seeds,
            view.visibleProducts,
            selectedProperties
          )
        : 0,
    [view, selectedProperties]
  );

  return (
    <div className="flex h-full bg-gray-200">
      <SideFilter onSelectedIdsChange={setSelectedIds} />
      <div className="relative flex-1 overflow-hidden">
        <div
          key={view?.unit.id ?? 'all'}
          className="absolute inset-0 animate-[seed-pool-fade-in_150ms_ease-out]"
        >
          {view ? (
            <TrendMap
              ref={mapRef}
              seeds={view.seeds}
              layoutMode="business"
              frame={{
                label: view.unit.label,
                products: view.visibleProducts ?? [],
                count: visibleCount,
              }}
              visibleProducts={view.visibleProducts}
              visibleProperties={selectedProperties}
            />
          ) : (
            <TrendMap
              ref={mapRef}
              seeds={SEED_POOL_MOCK_SEEDS}
              visibleProperties={selectedProperties}
            />
          )}
        </div>
        <FilterBar
          className="absolute top-0 left-0"
          onSelectedPropertiesChange={setSelectedProperties}
        />
        <BottomBar
          className="absolute bottom-4 left-1/2 -translate-x-1/2"
          selectedCount={selectedCount}
          onClearSelection={() => setSelectedCount(0)}
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
          onFitView={() => mapRef.current?.resetView()}
        />
      </div>
    </div>
  );
}
