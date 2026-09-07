import { useState } from 'react';
import { FilterItem } from '@/components/FilterItem';

export function FilterItemShowcase() {
  const [mSelected, setMSelected] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [sSelected, setSSelected] = useState(true);

  return (
    <div className="flex w-[220px] flex-col">
      <FilterItem
        size="M"
        text="텍스트"
        selected={mSelected}
        onSelectedChange={setMSelected}
        expanded={expanded}
        onExpandedChange={setExpanded}
      />
      {expanded && (
        <FilterItem
          size="S"
          text="텍스트"
          count={5}
          selected={sSelected}
          onSelectedChange={setSSelected}
        />
      )}
    </div>
  );
}
