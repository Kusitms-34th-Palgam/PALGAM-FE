import { useState } from 'react';
import { MyProfilePopoverSubMenu } from '@/components/layout/MyProfilePopoverSubMenu';
import { OptionItem } from '@/components/layout/OptionItem';

const OPTIONS = [
  '키친솔루션사업부',
  '리빙솔루션사업부',
  '빌트인/쿠킹사업부',
  '부품솔루션사업부',
];

export function MyProfilePopoverSubMenuShowcase() {
  const [selected, setSelected] = useState(OPTIONS[0]);

  return (
    <MyProfilePopoverSubMenu>
      {OPTIONS.map((text) => (
        <OptionItem
          key={text}
          text={text}
          selected={selected === text}
          onClick={() => setSelected(text)}
        />
      ))}
    </MyProfilePopoverSubMenu>
  );
}
