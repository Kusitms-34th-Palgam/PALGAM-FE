import { BadgeDot } from '@/components/BadgeDot';
import { cn } from '@/utils/cn';
import { CommentCard } from '@/widgets/seed-pool/CommentCard';
import { CommentField } from '@/widgets/seed-pool/CommentField';

export type CommentItem = {
  id: string;
  name: string;
  date: string;
  content: string;
  isMine: boolean;
  onDeleteClick?: () => void;
  linkText?: string;
  onLinkClick?: () => void;
};

type ModalCommentProps = {
  commentCount: number;
  hasNewComment?: boolean;
  comments: CommentItem[];
  value?: string;
  onChange?: (value: string) => void;
  onSubmit?: () => void;
  className?: string;
};

export function ModalComment({
  commentCount,
  hasNewComment = false,
  comments,
  value,
  onChange,
  onSubmit,
  className,
}: ModalCommentProps) {
  return (
    <div
      role="dialog"
      aria-label="댓글"
      className={cn(
        'bg-background-normal relative flex w-[369px] flex-col items-start gap-5 rounded-xl px-4 py-6 drop-shadow-[0px_4px_14.15px_rgba(14,15,17,0.15)]',
        className
      )}
    >
      <div className="flex items-center gap-1">
        <p className="text-body-4 text-foreground-normal-lighter">코멘트</p>
        <p className="text-title-6 text-foreground-normal-lighter">
          {commentCount}개
        </p>
        {hasNewComment && <BadgeDot />}
      </div>
      <div className="flex min-h-0 w-full flex-1 flex-col gap-2 overflow-y-auto">
        {comments.map((comment) => (
          <CommentCard
            key={comment.id}
            name={comment.name}
            date={comment.date}
            content={comment.content}
            isMine={comment.isMine}
            onDeleteClick={comment.onDeleteClick}
            linkText={comment.linkText}
            onLinkClick={comment.onLinkClick}
          />
        ))}
      </div>
      <CommentField
        className="w-full"
        placeholder="코멘트를 입력해 주세요"
        value={value}
        onChange={onChange}
        onClick={onSubmit}
      />
    </div>
  );
}
