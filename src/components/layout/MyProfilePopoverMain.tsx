import SliderIcon from '@/assets/icons/SliderL.svg?react';
import LogoutIcon from '@/assets/icons/LogoutL.svg?react';
import { UserAvatar } from '@/components/UserAvatar';
import { ActionMenuItem } from '@/components/layout/ActionMenuItem';
import { cn } from '@/utils/cn';

type MyProfilePopoverMainProps = {
  user: {
    name: string;
    department: string;
  };
  onChangeDepartmentClick?: () => void;
  onLogoutClick?: () => void;
  className?: string;
};

export function MyProfilePopoverMain({
  user,
  onChangeDepartmentClick,
  onLogoutClick,
  className,
}: MyProfilePopoverMainProps) {
  return (
    <div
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
          <ActionMenuItem
            icon={<SliderIcon className="size-6" />}
            title="사업부 변경"
            rightText={user.department}
            onClick={onChangeDepartmentClick}
          />
          <ActionMenuItem
            icon={<LogoutIcon className="size-6" />}
            title="로그아웃"
            onClick={onLogoutClick}
          />
        </div>
      </div>
    </div>
  );
}
