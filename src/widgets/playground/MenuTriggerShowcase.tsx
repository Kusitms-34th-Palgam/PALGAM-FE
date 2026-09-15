import { useState } from 'react';
import { MenuTrigger } from '@/components/MenuTrigger';
import {
  SEED_POOL_PROPERTY_ORDER,
  SEED_POOL_PROPERTY_STYLE,
} from '@/constants/seedPoolPropertyStyle';

const items = SEED_POOL_PROPERTY_ORDER.map((property) => ({
  label: property,
  indicatorClassName: SEED_POOL_PROPERTY_STYLE[property].base,
}));

export function MenuTriggerShowcase() {
  const [selected, setSelected] = useState<string>(items[0].label);

  return <MenuTrigger label={selected} items={items} onSelect={setSelected} />;
}
