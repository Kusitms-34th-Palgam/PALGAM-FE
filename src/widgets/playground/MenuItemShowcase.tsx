import { MenuItem } from '@/components/MenuItem';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import {
  SEED_POOL_PROPERTY_ORDER,
  SEED_POOL_PROPERTY_STYLE,
} from '@/constants/seedPoolPropertyStyle';

export function MenuItemShowcase() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        {SEED_POOL_PROPERTY_ORDER.map((property) => (
          <MenuItem
            key={property}
            label={SEED_POOL_PROPERTY_LABEL[property]}
            indicatorClassName={SEED_POOL_PROPERTY_STYLE[property].base}
          />
        ))}
      </div>
      <div className="flex items-center gap-2">
        {SEED_POOL_PROPERTY_ORDER.map((property) => (
          <MenuItem
            key={property}
            label={SEED_POOL_PROPERTY_LABEL[property]}
            indicatorClassName={SEED_POOL_PROPERTY_STYLE[property].base}
            selected
          />
        ))}
      </div>
    </div>
  );
}
