import { useState } from 'react';
import { OptionItem } from '@/components/layout/OptionItem';

const OPTIONS = ['키친솔루션사업부', 'H&A사업본부', 'HE사업본부'];

export function OptionItemShowcase() {
  const [selected, setSelected] = useState(OPTIONS[0]);

  return (
    <div className="flex w-51 flex-col">
      {OPTIONS.map((text) => (
        <OptionItem
          key={text}
          text={text}
          selected={selected === text}
          onClick={() => setSelected(text)}
        />
      ))}
    </div>
  );
}
