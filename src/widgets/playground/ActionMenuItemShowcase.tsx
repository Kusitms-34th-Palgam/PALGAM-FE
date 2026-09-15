import LogoutIcon from '@/assets/icons/ArrowUndoUpLeftM.svg?react';
import { ActionMenuItem } from '@/components/layout/ActionMenuItem';

export function ActionMenuItemShowcase() {
  return (
    <div className="w-[272px]">
      <ActionMenuItem
        icon={<LogoutIcon className="size-6" />}
        title="로그아웃"
        onClick={() => alert('클릭됨')}
      />
    </div>
  );
}
