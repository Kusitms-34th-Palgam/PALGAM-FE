import ChevronLeftIcon from '@/assets/icons/ChevronLeftM.svg?react';
import EditPencilLineIcon from '@/assets/icons/EditPencilLine.svg?react';

type SavedMapHeaderProps = {
  title: string;
  onBack?: () => void;
  onEditClick?: () => void;
};

export function SavedMapHeader({
  title,
  onBack,
  onEditClick,
}: SavedMapHeaderProps) {
  return (
    <div className="flex w-full items-center justify-between pt-3 pb-2.5">
      <div className="flex min-w-0 items-center gap-1.25 pb-0.5">
        <button
          type="button"
          aria-label="뒤로가기"
          onClick={onBack}
          className="text-foreground-normal size-6 shrink-0 hover:cursor-pointer"
        >
          <ChevronLeftIcon className="size-full" />
        </button>
        <div className="flex min-w-0 items-center gap-0.75">
          <p className="text-title-1 text-foreground-normal truncate">
            {title}
          </p>
          <EditPencilLineIcon
            aria-hidden="true"
            className="text-foreground-tetiary size-6 shrink-0"
          />
        </div>
      </div>
      <button
        type="button"
        onClick={onEditClick}
        className="bg-background-secondary-darker text-body-5 text-foreground-secondary shrink-0 rounded px-3 py-1 hover:cursor-pointer"
      >
        편집
      </button>
    </div>
  );
}
