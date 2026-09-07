import { useState } from 'react';
import HamburgerMIcon from '@/assets/icons/HamburgerM.svg?react';
import { SegmentItem } from '@/components/SegmentItem';

export function SegmentItemShowcase() {
  const [selected, setSelected] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <SegmentItem
        icon={<HamburgerMIcon className="size-5" />}
        text="텍스트"
        selected={selected}
        onClick={() => setSelected((prev) => !prev)}
      />
    </div>
  );
}
