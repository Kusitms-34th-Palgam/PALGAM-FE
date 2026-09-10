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
  isUnread?: boolean;
  onDeleteClick?: () => void;
  url?: string;
  linkText?: string;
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
      <div
        aria-hidden
        className="bg-background-normal absolute top-[5px] left-[333px] h-[78px] w-[69px] [clip-path:polygon(11.03%_4.81%,88.97%_50%,11.03%_75%)]"
      />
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
            isUnread={comment.isUnread}
            onDeleteClick={comment.onDeleteClick}
            url={comment.url}
            linkText={comment.linkText}
            surface="Flat"
          />
        ))}
      </div>
      <CommentField
        className="w-full"
        value={value}
        onChange={onChange}
        onClick={onSubmit}
      />
    </div>
  );
}
