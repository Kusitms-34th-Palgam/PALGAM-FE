import { useState } from 'react';
import { BottomBar } from './BottomBar';
import { SideFilter } from './SideFilter';

export function SeedPoolPage() {
  const [selectedCount, setSelectedCount] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="flex h-full bg-gray-200">
      <SideFilter />
      <div className="relative flex-1">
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
