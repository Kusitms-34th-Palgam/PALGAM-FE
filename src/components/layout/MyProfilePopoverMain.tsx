import { useCallback, useRef, useState } from 'react';
import type { RefObject } from 'react';
import { createPortal } from 'react-dom';
import SliderIcon from '@/assets/icons/SliderL.svg?react';
import LogoutIcon from '@/assets/icons/LogoutL.svg?react';
import { UserAvatar } from '@/components/UserAvatar';
import { ActionMenuItem } from '@/components/layout/ActionMenuItem';
import { MyProfilePopoverSubMenu } from '@/components/layout/MyProfilePopoverSubMenu';
import { OptionItem } from '@/components/layout/OptionItem';
import { SEED_POOL_CATEGORIES } from '@/constants/seedPoolCategories';
import { useClickOutside } from '@/hooks/useClickOutside';
import { cn } from '@/utils/cn';

// user.department(BUSINESS_DIVISION_LABELS 표기)와 SEED_POOL_CATEGORIES 표기가 어긋나는 예외만 변환
const DEPARTMENT_TO_SEED_POOL_LABEL: Record<string, string> = {
  빌트인쿠킹사업부: '빌트인/쿠킹사업부',
};

const toSeedPoolLabel = (department: string) =>
  DEPARTMENT_TO_SEED_POOL_LABEL[department] ?? department;

type MyProfilePopoverMainProps = {
  user: {
    name: string;
    department: string;
  };
  onChangeDepartmentClick?: () => void;
  onLogoutClick?: () => void;
  className?: string;
  // SideMenu처럼 상위에서 자체 outside-click을 두는 경우, 포탈로 렌더되는 서브메뉴를 그 판정에도 포함시키기 위한 공유 ref
  subMenuRef?: RefObject<HTMLDivElement | null>;
};

export function MyProfilePopoverMain({
  user,
  onChangeDepartmentClick,
  onLogoutClick,
  className,
  subMenuRef: externalSubMenuRef,
}: MyProfilePopoverMainProps) {
  const mainRef = useRef<HTMLDivElement>(null);
  const departmentItemRef = useRef<HTMLDivElement>(null);
  const internalSubMenuRef = useRef<HTMLDivElement>(null);
  const subMenuRef = externalSubMenuRef ?? internalSubMenuRef;
  const [isDepartmentMenuOpen, setIsDepartmentMenuOpen] = useState(false);
  const [subMenuPosition, setSubMenuPosition] = useState({
    left: 0,
    bottom: 0,
  });
  // 실제 사업부 변경 연동 전이라 시각적 선택 상태만 로컬로 유지
  const [selectedDepartment, setSelectedDepartment] = useState(
    toSeedPoolLabel(user.department)
  );

  const handleDepartmentClick = useCallback(() => {
    const mainRect = mainRef.current?.getBoundingClientRect();
    const itemRect = departmentItemRef.current?.getBoundingClientRect();
    if (mainRect && itemRect) {
      setSubMenuPosition({
        left: mainRect.right - 18,
        bottom: window.innerHeight - itemRect.bottom,
      });
    }
    setIsDepartmentMenuOpen((prev) => !prev);
    onChangeDepartmentClick?.();
  }, [onChangeDepartmentClick]);

  const closeDepartmentMenu = useCallback(
    () => setIsDepartmentMenuOpen(false),
    []
  );

  useClickOutside(
    [departmentItemRef, subMenuRef],
    closeDepartmentMenu,
    isDepartmentMenuOpen
  );

  return (
    <div
      ref={mainRef}
      className={cn(
        'bg-background-normal border-background-secondary flex w-[306px] flex-col items-end justify-end rounded border px-4 py-5 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-4">
        <div className="border-background-secondary flex w-full items-center gap-3 border-b pb-3">
          <UserAvatar name={user.name} size="L" />
          <div className="flex flex-col items-start gap-1">
            <p className="text-body-3 text-foreground-normal-lighter">
              {user.department}
            </p>
            <div className="flex items-end gap-1">
              <p className="text-heading-2 text-foreground-normal">
                {user.name}
              </p>
              <p className="text-body-1 text-foreground-secondary">님</p>
            </div>
          </div>
        </div>
        <div className="flex w-full flex-col items-start gap-1">
          <div ref={departmentItemRef} className="w-full">
            <ActionMenuItem
              icon={<SliderIcon className="size-6" />}
              title="사업부 변경"
              rightText={user.department}
              onClick={handleDepartmentClick}
            />
          </div>
          <ActionMenuItem
            icon={<LogoutIcon className="size-6" />}
            title="로그아웃"
            onClick={onLogoutClick}
          />
        </div>
      </div>
      {isDepartmentMenuOpen &&
        createPortal(
          <div
            ref={subMenuRef}
            className="fixed z-10"
            style={{
              left: subMenuPosition.left,
              bottom: subMenuPosition.bottom,
            }}
          >
            <MyProfilePopoverSubMenu>
              {SEED_POOL_CATEGORIES.map((category) => (
                <OptionItem
                  key={category.id}
                  text={category.label}
                  selected={selectedDepartment === category.label}
                  onClick={() => {
                    setSelectedDepartment(category.label);
                    closeDepartmentMenu();
                  }}
                />
              ))}
            </MyProfilePopoverSubMenu>
          </div>,
          document.body
        )}
    </div>
  );
}
