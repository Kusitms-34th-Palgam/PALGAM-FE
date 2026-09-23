import CloseIcon from '@/assets/icons/CloseM.svg?react';
import { TextField } from '@/components/TextField';
import type { ViewType } from '@/types/seed-pool/viewType';
import { cn } from '@/utils/cn';
import {
  ComponentBookmarkList,
  type ComponentBookmarkListProps,
} from './ComponentBookmarkList';

type BookmarkListItem = ComponentBookmarkListProps & { id: string };

type BookmarkRightSidebarProps = {
  viewType?: ViewType;
  bookmarks: BookmarkListItem[];
  // 서버가 내려주는 전체 개수 — 페이지네이션 등으로 bookmarks 길이와 다를 수 있다
  count?: number;
  searchValue?: string;
  onSearchChange?: (value: string) => void;
  onClose?: () => void;
  className?: string;
};

export function BookmarkRightSidebar({
  viewType = 'trendMap',
  bookmarks,
  count = bookmarks.length,
  searchValue = '',
  onSearchChange,
  onClose,
  className,
}: BookmarkRightSidebarProps) {
  const isList = viewType === 'list';

  return (
    <div
      className={cn(
        'bg-background-normal flex w-[474px] flex-col items-center px-4 py-5 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        isList ? 'h-full' : 'max-h-[952px] justify-center gap-4 rounded-lg',
        className
      )}
    >
      <div
        className={cn(
          'flex min-h-0 w-full flex-1 flex-col items-start',
          isList ? 'gap-4' : 'gap-3'
        )}
      >
        <div className="flex w-full items-center justify-between px-3">
          <div className="flex items-center gap-1">
            <p className="text-title-2 text-foreground-secondary">북마크</p>
            <p className="text-body-4 text-foreground-secondary-lighter">
              {count}개
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="닫기"
            className="text-foreground-secondary-lighter hover:cursor-pointer"
          >
            <CloseIcon aria-hidden="true" className="size-5" />
          </button>
        </div>

        {isList && (
          <TextField
            size="S"
            placeholder="북마크 검색"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            containerClassName="w-full"
            className="text-[14px]"
          />
        )}

        <div className="flex min-h-0 w-full flex-1 flex-col items-start overflow-y-auto">
          {bookmarks.map(({ id, ...item }) => (
            <ComponentBookmarkList key={id} {...item} />
          ))}
        </div>
      </div>

      {!isList && (
        <div className="flex flex-col items-center gap-3">
          <TextField
            size="M"
            placeholder="북마크 검색"
            value={searchValue}
            onChange={(e) => onSearchChange?.(e.target.value)}
            containerClassName="w-[434px] bg-background-secondary"
            className="text-[14px]"
          />
        </div>
      )}
    </div>
  );
}
