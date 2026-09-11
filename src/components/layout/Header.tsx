import { useMatches } from '@tanstack/react-router';
import ReloadSIcon from '@/assets/icons/ReloadS.svg?react';
import { UserAvatar } from '@/components/UserAvatar';
import { TextField } from '@/components/TextField';
import { cn } from '@/utils/cn';

type HeaderProps = {
  seedCount?: number;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onReloadClick?: () => void;
};

// 로그인/회원가입 미구현이라 실제 접속자 목록 대신 더미 데이터로 최대 3명만 표시
const VIEWER_NAMES = ['김', '이', '박'] as const;

export function Header({
  seedCount,
  searchValue,
  onSearchChange,
  onReloadClick,
}: HeaderProps) {
  const matches = useMatches();
  const title = [...matches].reverse().find((match) => match.staticData?.title)
    ?.staticData.title;
  const isSeedPool = matches.some((match) => match.pathname === '/seed-pool');

  return (
    <header className="border-border-secondary bg-background-normal flex h-16 items-center justify-between border-b px-5 py-2">
      <div className="flex items-center gap-5">
        <div className="flex items-center gap-2">
          {isSeedPool && (
            <button
              type="button"
              aria-label="새로고침"
              onClick={onReloadClick}
              className="bg-background-secondary-darker flex size-6 cursor-pointer items-center justify-center rounded"
            >
              <ReloadSIcon className="text-foreground-normal size-4" />
            </button>
          )}
          <div className="flex items-end gap-1">
            <h1 className="text-title-2 text-foreground-normal">{title}</h1>
            {isSeedPool && (
              <span className="text-title-5 text-foreground-secondary-lighter">
                · {seedCount ?? 0}개
              </span>
            )}
          </div>
        </div>
        {isSeedPool && (
          <TextField
            containerClassName="w-76"
            placeholder="신호검색"
            value={searchValue}
            onChange={(event) => onSearchChange?.(event.target.value)}
          />
        )}
      </div>
      <div className="flex items-center">
        {VIEWER_NAMES.map((name, index) => (
          <UserAvatar
            key={name}
            name={name}
            size="M"
            className={cn(
              'border-background-normal border-2',
              index > 0 && '-ml-2'
            )}
          />
        ))}
      </div>
    </header>
  );
}
