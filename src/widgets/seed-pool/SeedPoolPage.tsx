import { useState } from 'react';
import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import { BottomBar } from './BottomBar';
import { SideFilter } from './SideFilter';
import { TrendMap } from './TrendMap';

// ponytail: 목 데이터 직접 import — API 계약(§3) 확정 시 hooks/queries로 교체

export function SeedPoolPage() {
  const [selectedCount, setSelectedCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="flex h-full bg-gray-200">
      <SideFilter />
      <div className="relative flex-1 overflow-hidden">
        <TrendMap seeds={SEED_POOL_MOCK_SEEDS} />
        <BottomBar
          className="absolute bottom-20 left-1/2 -translate-x-1/2"
          selectedCount={selectedCount}
          onClearSelection={() => setSelectedCount(0)}
          currentPage={currentPage}
          totalPages={1}
          onPageChange={setCurrentPage}
        />
      </div>
    </div>
  );
}
