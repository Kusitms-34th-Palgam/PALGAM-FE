import { useState } from 'react';
import { PagenationItem } from '@/components/PagenationItem';

export function PagenationItemShowcase() {
  const [page, setPage] = useState(1);

  return (
    <div className="flex items-center gap-2">
      {[1, 2, 3, 4, 5].map((p) => (
        <PagenationItem
          key={p}
          page={p}
          active={page === p}
          onClick={() => setPage(p)}
        />
      ))}
    </div>
  );
}
