import { useState } from 'react';
import { MenuTrigger } from '@/components/MenuTrigger';
import {
  BUSINESS_DIVISION_ORDER,
  BUSINESS_DIVISION_STYLE,
} from '@/constants/businessDivisionStyle';

const items = BUSINESS_DIVISION_ORDER.map((businessDivision) => ({
  label: businessDivision,
  indicatorClassName: BUSINESS_DIVISION_STYLE[businessDivision].base,
}));

export function MenuTriggerShowcase() {
  const [selected, setSelected] = useState<string>(items[0].label);

  return <MenuTrigger label={selected} items={items} onSelect={setSelected} />;
}
