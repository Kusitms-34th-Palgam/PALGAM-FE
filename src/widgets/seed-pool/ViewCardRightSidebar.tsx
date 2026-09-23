import CloseIcon from '@/assets/icons/CloseM.svg?react';
import type { ViewType } from '@/types/seed-pool/viewType';
import { cn } from '@/utils/cn';
import { ViewCard, type ViewCardProps } from './ViewCard';

type ViewCardListItem = ViewCardProps & { id: string };

type ViewCardRightSidebarProps = {
  viewType: ViewType;
  items: ViewCardListItem[];
  onClose?: () => void;
  className?: string;
};

export function ViewCardRightSidebar({
  viewType,
  items,
  onClose,
  className,
}: ViewCardRightSidebarProps) {
  const isList = viewType === 'list';

  return (
    <div
      className={cn(
        'bg-background-normal flex w-[474px] flex-col items-center gap-5 px-4 py-6 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        isList ? 'h-full' : 'max-h-[952px] rounded-lg',
        className
      )}
    >
      <div className="flex min-h-0 w-full flex-1 flex-col items-start gap-3">
        <div className="flex w-full items-center justify-between px-3">
          <div className="flex items-center gap-2">
            <p className="text-title-2 text-foreground-secondary">최근 본</p>
            <p className="text-body-4 text-foreground-tetiary">
              최근 본 내역은 최대 20개까지 볼 수 있습니다.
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
        <div className="flex min-h-0 w-full flex-1 flex-col items-start gap-2 overflow-y-auto">
          {items.slice(0, 20).map(({ id, ...item }) => (
            <ViewCard key={id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
