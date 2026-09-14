import { useMemo, useRef, useState } from 'react';
import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';
import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';
import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { BottomBar } from './BottomBar';
import { FilterBar } from './FilterBar';
import {
  countVisibleSeeds,
  resolveBusinessView,
  toInformationRightSidebarProps,
} from './helpers';
import { InformationRightSidebar } from './InformationRightSidebar';
import { SideFilter } from './SideFilter';
import { TrendMap, type TrendMapHandle } from './TrendMap';

// ponytail: 목 데이터 직접 import — API 계약(§3) 확정 시 hooks/queries로 교체

// InformationRightSidebar(trendMap variant) w-[501px] + right-5(20px)와 맞춰둔다 — 하나가 바뀌면 같이 바꿔야 한다
const DETAIL_PANEL_RESERVED_WIDTH = 521;

export function SeedPoolPage() {
  const [selectedCount, setSelectedCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedProperties, setSelectedProperties] = useState<
    SeedPoolProperty[]
  >(SEED_POOL_PROPERTY_ORDER);
  const [selectedSeedId, setSelectedSeedId] = useState<string | null>(null);
  const [detailBookmarked, setDetailBookmarked] = useState(false);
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
              selectedSeedId={selectedSeedId}
              onSeedClick={setSelectedSeedId}
              onEmptyClick={() => setSelectedSeedId(null)}
              panelReservedWidth={DETAIL_PANEL_RESERVED_WIDTH}
            />
          ) : (
            <TrendMap
              ref={mapRef}
              seeds={SEED_POOL_MOCK_SEEDS}
              visibleProperties={selectedProperties}
              selectedSeedId={selectedSeedId}
              onSeedClick={setSelectedSeedId}
              onEmptyClick={() => setSelectedSeedId(null)}
              panelReservedWidth={DETAIL_PANEL_RESERVED_WIDTH}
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
        {selectedSeedId && (
          <InformationRightSidebar
            // ponytail: 144px = 상단 32px + (BottomBar 기본 높이 64px + bottom-4 16px + 여유 32px).
            // BottomBar 기본(뷰) 모드 높이 기준 — 선택 모드 등 더 높아지는 상태에서는 여백이 줄어든다.
            // overflow-y-auto는 넣지 않는다 — overflow-y를 지정하면 CSS 스펙상 overflow-x도
            // auto로 취급돼 ModalScore·ModalComment의 왼쪽으로 튀어나가는 팝오버가 잘린다.
            // 지금까지 실측 데이터로는 내용이 max-height를 넘긴 적이 없어 당장은 손해가 적다.
            className="absolute top-8 right-5 max-h-[calc(100%-144px)]"
            {...toInformationRightSidebarProps(
              SEED_POOL_MOCK_BLOCK_DETAIL,
              detailBookmarked
            )}
            onBookmarkClick={() => setDetailBookmarked((prev) => !prev)}
          />
        )}
      </div>
    </div>
  );
}
