import TrashFullSIcon from '@/assets/icons/TrashFullS.svg?react';
import { MentionText } from '@/components/MentionText';
import { TextLink } from '@/components/TextLink';
import { UserAvatar } from '@/components/UserAvatar';
import { cn } from '@/utils/cn';

type CommentCardProps = {
  name: string;
  date: string;
  content: string;
  isMine: boolean;
  onDeleteClick?: () => void;
  url?: string;
  linkText?: string;
  className?: string;
};

export function CommentCard({
  name,
  date,
  content,
  isMine,
  onDeleteClick,
  url,
  linkText,
  className,
}: CommentCardProps) {
  return (
    <div
      className={cn(
        'hover:bg-background-secondary flex w-full flex-col items-end gap-3 rounded p-3 transition-colors duration-200',
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-2">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <UserAvatar name={name} size="S" />
            <p className="text-title-6 text-foreground-normal-lighter">
              {name}
            </p>
            <p className="text-body-5 text-foreground-tetiary-lighter">
              {date}
            </p>
          </div>
          {isMine && onDeleteClick && (
            <button
              type="button"
              aria-label="댓글 삭제"
              onClick={onDeleteClick}
              className="text-foreground-tetiary size-4 shrink-0 cursor-pointer"
            >
              <TrashFullSIcon className="size-full" />
            </button>
          )}
        </div>
        <p className="text-body-4 text-foreground-secondary w-full">
          <MentionText text={content} />
        </p>
      </div>
      {url && linkText && <TextLink text={linkText} link={url} />}
    </div>
  );
}
