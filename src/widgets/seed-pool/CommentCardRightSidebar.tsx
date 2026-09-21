import CloseIcon from '@/assets/icons/CloseM.svg?react';
import type { ViewType } from '@/types/seed-pool/viewType';
import { cn } from '@/utils/cn';
import { CommentCard } from '@/widgets/seed-pool/CommentCard';
import type { CommentItem } from '@/widgets/seed-pool/ModalComment';

type CommentCardRightSidebarProps = {
  viewType: ViewType;
  comments: CommentItem[];
  onClose?: () => void;
  className?: string;
};

export function CommentCardRightSidebar({
  viewType,
  comments,
  onClose,
  className,
}: CommentCardRightSidebarProps) {
  const isTrendMap = viewType === 'trendMap';

  return (
    <div
      className={cn(
        'bg-background-normal flex w-[401px] flex-col items-center gap-7 px-4 py-6 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        isTrendMap ? 'max-h-[952px] rounded-lg' : 'h-full',
        className
      )}
    >
      <div className="flex min-h-0 w-full flex-1 flex-col gap-3">
        <div className="flex w-full items-center justify-between px-3">
          <div className="flex items-center gap-1">
            <p className="text-title-2 text-foreground-secondary">코멘트</p>
            <p className="text-body-4 text-foreground-secondary-lighter">
              {comments.length}개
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
        <div className="flex min-h-0 w-full flex-1 flex-col gap-1 overflow-y-auto">
          {comments.map((comment) => (
            <CommentCard
              key={comment.id}
              name={comment.name}
              date={comment.date}
              content={comment.content}
              isMine={comment.isMine}
              onDeleteClick={comment.onDeleteClick}
              url={comment.url}
              linkText={comment.linkText}
              className="w-full"
            />
          ))}
        </div>
      </div>
      {/* TODO: 리스트뷰도 빈 화면 클릭 시 닫히는 동작 + 문구 노출이 필요해 보이지만 디자인 컨펌 필요 — 컨펌 전까지는 트렌드맵에서만 노출 */}
      {isTrendMap && (
        <p className="text-body-5 text-foreground-tetiary-lighter text-center">
          빈 화면을 누르면 닫힙니다
        </p>
      )}
    </div>
  );
}
