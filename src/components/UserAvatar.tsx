import { cn } from '@/utils/cn';

type UserAvatarSize = 'S' | 'M' | 'L';

type UserAvatarProps = {
  name: string;
  size?: UserAvatarSize;
  className?: string;
};

const USER_AVATAR_COLORS = [
  'bg-background-primary',
  'bg-foreground-normal-lighter',
  'bg-foreground-secondary-lighter',
] as const;

const sizeStyles: Record<UserAvatarSize, string> = {
  L: 'size-20 border-4 text-[28px] font-semibold',
  M: 'size-10 border-[2.5px] text-title-5',
  S: 'size-8 border-2 text-caption-1',
};

// 로그인 미구현 상태라 서버가 배정한 색이 없음 — 이름 해시로 3색 중 하나를 고정 배정해 리렌더링·재방문에도 같은 색 유지
function getColorByName(name: string) {
  const hash = Array.from(name).reduce(
    (acc, char) => acc + char.charCodeAt(0),
    0
  );
  return USER_AVATAR_COLORS[hash % USER_AVATAR_COLORS.length];
}

export function UserAvatar({ name, size = 'M', className }: UserAvatarProps) {
  return (
    <div
      className={cn(
        'border-border-normal inline-flex items-center justify-center rounded-full',
        sizeStyles[size],
        getColorByName(name),
        'text-foreground-normal-reverse hover:border-border-quanternary hover:bg-background-primary-strong hover:text-foreground-tetiary-lighter',
        className
      )}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
