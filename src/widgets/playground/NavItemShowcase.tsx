import AddPlusIcon from '@/assets/icons/AddPlus.svg?react';
import { NavItem } from '@/components/NavItem';

export function NavItemShowcase() {
  return (
    <div className="flex items-center gap-3">
      <NavItem
        to="/"
        icon={<AddPlusIcon className="size-5" />}
        ariaLabel="기본"
      />
      <NavItem
        to="/playground"
        icon={<AddPlusIcon className="size-5" />}
        ariaLabel="활성 (현재 페이지)"
      />
      <NavItem
        to="/seed-pool"
        icon={<AddPlusIcon className="size-5" />}
        ariaLabel="배지"
        badgeDot
      />
    </div>
  );
}
