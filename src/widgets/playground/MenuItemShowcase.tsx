import { MenuItem } from '@/components/MenuItem';
import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';

export function MenuItemShowcase() {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-2">
        {SEED_POOL_PROPERTY_ORDER.map((property) => (
          <MenuItem key={property} property={property} />
        ))}
      </div>
      <div className="flex items-center gap-2">
        {SEED_POOL_PROPERTY_ORDER.map((property) => (
          <MenuItem key={property} property={property} selected />
        ))}
      </div>
    </div>
  );
}
