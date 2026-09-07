import { useState } from 'react';
import HamburgerMIcon from '@/assets/icons/HamburgerM.svg?react';
import MoreGridSmallMIcon from '@/assets/icons/MoreGridSmallM.svg?react';
import { SegmentedControl } from '@/components/SegmentedControl';

export function SegmentedControlShowcase() {
  const [selected, setSelected] = useState<'left' | 'right'>('left');

  return (
    <SegmentedControl
      leftIcon={<MoreGridSmallMIcon className="size-5" />}
      leftText="버블"
      rightIcon={<HamburgerMIcon className="size-5" />}
      rightText="리스트"
      selected={selected}
      onSelectedChange={setSelected}
    />
  );
}
