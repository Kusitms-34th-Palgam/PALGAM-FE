import { useState } from 'react';
import HamburgerMIcon from '@/assets/icons/HamburgerM.svg?react';
import { BottombatItem } from '@/components/BottombatItem';

export function BottombatItemShowcase() {
  const [selected, setSelected] = useState(false);

  return (
    <div className="flex items-center gap-2">
      <BottombatItem
        icon={<HamburgerMIcon className="size-5" />}
        text="텍스트"
        label="Label"
        type="General"
        selected={selected}
        onClick={() => setSelected((prev) => !prev)}
      />
      <BottombatItem
        icon={<HamburgerMIcon className="size-5" />}
        text="텍스트"
        label="Label"
        type="PositioningMap"
        selected={selected}
        onClick={() => setSelected((prev) => !prev)}
      />
    </div>
  );
}
