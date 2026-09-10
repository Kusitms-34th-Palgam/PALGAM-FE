import { useMemo, useRef, useState } from 'react';
import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import { BottomBar } from './BottomBar';
import { FilterBar } from './FilterBar';
import { resolveBusinessView } from './helpers';
import { SideFilter } from './SideFilter';
import { TrendMap, type TrendMapHandle } from './TrendMap';

// ponytail: 목 데이터 직접 import — API 계약(§3) 확정 시 hooks/queries로 교체

export function SeedPoolPage() {
  const [selectedCount, setSelectedCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const mapRef = useRef<TrendMapHandle>(null);

  // packSeedPool은 초선형이라 페이지네이션·카운트 리렌더마다 다시 돌지 않게 memo한다
  const view = useMemo(
    () => resolveBusinessView(selectedIds, SEED_POOL_MOCK_SEEDS),
    [selectedIds]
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
                count: view.visibleCount,
              }}
              visibleProducts={view.visibleProducts}
            />
          ) : (
            <TrendMap ref={mapRef} seeds={SEED_POOL_MOCK_SEEDS} />
          )}
        </div>
        <FilterBar className="absolute top-0 left-0" />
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
