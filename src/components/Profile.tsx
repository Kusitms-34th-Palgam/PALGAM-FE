import { cn } from '@/utils/cn';

type ProfileSize = 'S' | 'M';

type ProfileProps = {
  name: string;
  size?: ProfileSize;
  className?: string;
};

const PROFILE_COLORS = [
  'bg-background-primary',
  'bg-foreground-normal-lighter',
  'bg-foreground-secondary-lighter',
] as const;

const sizeStyles: Record<ProfileSize, string> = {
  M: 'size-[32px] text-title-5',
  S: 'size-[25px] text-caption-1',
};

// 로그인 미구현 상태라 서버가 배정한 색이 없음 — 이름 해시로 3색 중 하나를 고정 배정해 리렌더링·재방문에도 같은 색 유지
function getColorByName(name: string) {
  const hash = Array.from(name).reduce(
    (acc, char) => acc + char.charCodeAt(0),
    0
  );
  return PROFILE_COLORS[hash % PROFILE_COLORS.length];
}

export function Profile({ name, size = 'M', className }: ProfileProps) {
  return (
    <div
      className={cn(
        'inline-flex items-center justify-center rounded-full',
        sizeStyles[size],
        getColorByName(name),
        'text-foreground-normal-reverse',
        className
      )}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
}
