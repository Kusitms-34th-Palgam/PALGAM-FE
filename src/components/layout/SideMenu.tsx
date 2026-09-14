import HouseIcon from '@/assets/icons/HouseM.svg?react';
import ChatIcon from '@/assets/icons/ChatM.svg?react';
import logoMark from '@/assets/images/LogoMark.svg';
import { NavItem } from '@/components/NavItem';
import { UserAvatar } from '@/components/UserAvatar';

const NAV_ITEMS = [
  { to: '/', icon: HouseIcon, ariaLabel: 'Home' },
  { to: '/seed-pool', icon: ChatIcon, ariaLabel: 'Seed Pool' },
] as const;

type SideMenuProps = {
  userName: string;
  /** 항목별 알림 뱃지 표시 여부 — 표시 기준이 아직 정해지지 않아 우선 prop으로만 노출, 기본 false */
  homeBadgeDot?: boolean;
  seedPoolBadgeDot?: boolean;
};

export function SideMenu({
  userName,
  homeBadgeDot = false,
  seedPoolBadgeDot = false,
}: SideMenuProps) {
  const badgeDotByPath: Record<(typeof NAV_ITEMS)[number]['to'], boolean> = {
    '/': homeBadgeDot,
    '/seed-pool': seedPoolBadgeDot,
  };

  return (
    <nav className="border-border-secondary bg-background-normal flex flex-col items-center justify-between border-r p-5">
      <div className="flex flex-col items-center gap-5">
        <img src={logoMark} alt="LG" className="size-[29px]" />
        <div className="flex w-12 flex-col items-start gap-2">
          {NAV_ITEMS.map(({ to, icon: Icon, ariaLabel }) => (
            <NavItem
              key={to}
              to={to}
              ariaLabel={ariaLabel}
              icon={<Icon className="size-5" />}
              badgeDot={badgeDotByPath[to]}
            />
          ))}
        </div>
      </div>
      <UserAvatar name={userName} size="M" />
    </nav>
  );
}
