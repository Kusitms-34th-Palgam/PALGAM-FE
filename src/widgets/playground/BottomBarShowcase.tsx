import { useState } from 'react';
import { TextButton } from '@/components/TextButton';
import type { ViewType } from '@/types/seed-pool/viewType';
import { BottomBar } from '@/widgets/seed-pool/BottomBar';

const TOTAL_PAGES = 12;
const MAX_SELECTABLE_COUNT = 10;

export function BottomBarShowcase() {
  const [selectedCount, setSelectedCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [viewType, setViewType] = useState<ViewType>('trendMap');
  const [isPositioning, setIsPositioning] = useState(false);
  const [createdMapName, setCreatedMapName] = useState<string | null>(null);
  const [mapText, setMapText] = useState('');

  return (
    <div className="flex flex-col gap-4">
      <p className="text-body-4 text-foreground-secondary">
        viewType: {viewType} · selectedCount: {selectedCount} · currentPage:{' '}
        {currentPage}
        {createdMapName && <> · 마지막 저장된 맵: "{createdMapName}"</>}
      </p>
      <div className="flex items-center gap-2">
        <TextButton
          size="S"
          variant="secondary"
          leftIcon={false}
          rightIcon={false}
          onClick={() =>
            setSelectedCount((prev) => Math.min(prev + 1, MAX_SELECTABLE_COUNT))
          }
        >
          버블 클릭 시뮬레이션 (+1)
        </TextButton>
        <TextButton
          size="S"
          variant="secondary"
          leftIcon={false}
          rightIcon={false}
          onClick={() => setSelectedCount(0)}
        >
          선택 초기화
        </TextButton>
      </div>
      <BottomBar
        selectedCount={selectedCount}
        onClearSelection={() => setSelectedCount(0)}
        currentPage={currentPage}
        totalPages={TOTAL_PAGES}
        onPageChange={setCurrentPage}
        viewType={viewType}
        onViewTypeChange={setViewType}
        isPositioning={isPositioning}
        onPositioningChange={setIsPositioning}
        onCreateMap={setCreatedMapName}
        mapText={mapText}
        onMapTextChange={setMapText}
      />
    </div>
  );
}
