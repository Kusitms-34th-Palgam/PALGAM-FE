import { MenuItem } from '@/components/MenuItem';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import {
  BUSINESS_DIVISION_ORDER,
  BUSINESS_DIVISION_STYLE,
} from '@/constants/businessDivisionStyle';

export function MenuItemShowcase() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        {BUSINESS_DIVISION_ORDER.map((businessDivision) => (
          <MenuItem
            key={businessDivision}
            label={BUSINESS_DIVISION_LABELS[businessDivision]}
            indicatorClassName={BUSINESS_DIVISION_STYLE[businessDivision].base}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        {BUSINESS_DIVISION_ORDER.map((businessDivision) => (
          <MenuItem
            key={businessDivision}
            label={BUSINESS_DIVISION_LABELS[businessDivision]}
            indicatorClassName={BUSINESS_DIVISION_STYLE[businessDivision].base}
            selected
          />
        ))}
      </div>
    </div>
  );
}
