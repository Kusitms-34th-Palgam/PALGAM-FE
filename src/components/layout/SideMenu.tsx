import { useCallback, useRef, useState } from 'react';
import HouseIcon from '@/assets/icons/HouseM.svg?react';
import FilterEnvironmentIcon from '@/assets/icons/FilterEnvironmentM.svg?react';
import logoMark from '@/assets/images/LogoMark.svg';
import { NavItem } from '@/components/NavItem';
import { UserAvatar } from '@/components/UserAvatar';
import { MyProfilePopoverMain } from '@/components/layout/MyProfilePopoverMain';
import { useClickOutside } from '@/hooks/useClickOutside';

const NAV_ITEMS = [
  { to: '/', icon: HouseIcon, ariaLabel: 'Home' },
  { to: '/seed-pool', icon: FilterEnvironmentIcon, ariaLabel: 'Seed Pool' },
] as const;

type SideMenuProps = {
  userName: string;
  department: string;
  onDepartmentSelect?: (businessDivision: string) => void;
  onLogoutClick?: () => void;
  /** 항목별 알림 뱃지 표시 여부 — 표시 기준이 아직 정해지지 않아 우선 prop으로만 노출, 기본 false */
  homeBadgeDot?: boolean;
  seedPoolBadgeDot?: boolean;
};

export function SideMenu({
  userName,
  department,
  onDepartmentSelect,
  onLogoutClick,
  homeBadgeDot = false,
  seedPoolBadgeDot = false,
}: SideMenuProps) {
  const badgeDotByPath: Record<(typeof NAV_ITEMS)[number]['to'], boolean> = {
    '/': homeBadgeDot,
    '/seed-pool': seedPoolBadgeDot,
  };

  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [popoverBottom, setPopoverBottom] = useState(0);
  const avatarButtonRef = useRef<HTMLButtonElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  // 사업부 변경 서브메뉴는 filter 문제로 document.body에 포탈 렌더되어 popoverRef 하위에 잡히지 않음 — 별도로 outside 판정에 포함
  const subMenuRef = useRef<HTMLDivElement>(null);

  const handleAvatarClick = useCallback(() => {
    const avatarTop = avatarButtonRef.current?.getBoundingClientRect().top ?? 0;
    setPopoverBottom(window.innerHeight - avatarTop + 20);
    setIsProfileOpen((prev) => !prev);
  }, []);

  const closeProfile = useCallback(() => setIsProfileOpen(false), []);

  useClickOutside(
    [avatarButtonRef, popoverRef, subMenuRef],
    closeProfile,
    isProfileOpen
  );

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
      <button ref={avatarButtonRef} type="button" onClick={handleAvatarClick}>
        <UserAvatar name={userName} size="M" />
      </button>
      {isProfileOpen && (
        <div
          ref={popoverRef}
          className="fixed left-5 z-10"
          style={{ bottom: popoverBottom }}
        >
          <MyProfilePopoverMain
            user={{ name: userName, department }}
            onDepartmentSelect={onDepartmentSelect}
            onLogoutClick={onLogoutClick}
            subMenuRef={subMenuRef}
          />
        </div>
      )}
    </nav>
  );
}
