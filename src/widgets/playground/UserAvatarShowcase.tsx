import { UserAvatar } from '@/components/UserAvatar';

export function UserAvatarShowcase() {
  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-3">
        <UserAvatar name="Ann" size="L" />
        <UserAvatar name="Kim" size="L" />
        <UserAvatar name="Lee" size="L" />
      </div>
      <div className="flex items-center gap-3">
        <UserAvatar name="Ann" />
        <UserAvatar name="Kim" />
        <UserAvatar name="Lee" />
      </div>
      <div className="flex items-center gap-3">
        <UserAvatar name="Ann" size="S" />
        <UserAvatar name="Kim" size="S" />
        <UserAvatar name="Lee" size="S" />
      </div>
    </div>
  );
}
