import { useState } from 'react';
import { IconButton } from '@/components/IconButton';

export function IconButtonShowcase() {
  const [selected, setSelected] = useState(false);

  return (
    <div className="flex items-center gap-3">
      <IconButton />
      <IconButton selected />
      <IconButton disabled />
      <IconButton
        selected={selected}
        onClick={() => setSelected((prev) => !prev)}
      />
    </div>
  );
}
