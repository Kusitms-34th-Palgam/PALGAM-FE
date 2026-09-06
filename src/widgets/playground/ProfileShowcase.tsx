import { Profile } from '@/components/Profile';

export function ProfileShowcase() {
  return (
    <div className="flex items-center gap-6">
      <div className="flex items-center gap-3">
        <Profile name="Ann" />
        <Profile name="Kim" />
        <Profile name="Lee" />
      </div>
      <div className="flex items-center gap-3">
        <Profile name="Ann" size="S" />
        <Profile name="Kim" size="S" />
        <Profile name="Lee" size="S" />
      </div>
    </div>
  );
}
