import TrashFullSIcon from '@/assets/icons/TrashFullS.svg?react';
import { BadgeDot } from '@/components/BadgeDot';
import { TextLink } from '@/components/TextLink';
import { cn } from '@/utils/cn';

type CommentCardSurface = 'Flat' | 'Card';

type CommentCardProps = {
  name: string;
  date: string;
  content: string;
  isMine: boolean;
  surface?: CommentCardSurface;
  onDeleteClick?: () => void;
  isUnread?: boolean;
  url?: string;
  linkText?: string;
  className?: string;
};

function renderContent(content: string) {
  return content.split(/(@\S+)/g).map((part, index) =>
    part.startsWith('@') ? (
      <span key={index} className="text-foreground-primary font-bold">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function CommentCard({
  name,
  date,
  content,
  isMine,
  surface = 'Card',
  onDeleteClick,
  isUnread = false,
  url,
  linkText,
  className,
}: CommentCardProps) {
  return (
    <div
      className={cn(
        'flex w-full flex-col items-end gap-3 p-3',
        surface === 'Card'
          ? 'bg-background-secondary rounded-lg'
          : 'bg-background-normal border-background-secondary border-b',
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-2">
        <div className="flex w-full items-center justify-between">
          <div className="flex items-center gap-2">
            <div
              className={cn(
                'flex size-8 shrink-0 items-center justify-center rounded-full',
                isMine ? 'bg-red-400' : 'bg-background-normal-inverse'
              )}
            >
              <span className="text-caption-1 text-foreground-normal-reverse">
                {name.charAt(0)}
              </span>
            </div>
            <p className="text-title-6 text-foreground-secondary">{name}</p>
            <p className="text-body-5 text-foreground-tetiary-lighter">
              {date}
            </p>
          </div>
          {isMine ? (
            <button
              type="button"
              aria-label="댓글 삭제"
              onClick={onDeleteClick}
              className="text-foreground-tetiary size-4 shrink-0"
            >
              <TrashFullSIcon className="size-full" />
            </button>
          ) : (
            isUnread && <BadgeDot />
          )}
        </div>
        <p className="text-body-4 text-foreground-secondary w-full">
          {renderContent(content)}
        </p>
      </div>
      {url && linkText && <TextLink text={linkText} link={url} />}
    </div>
  );
}
