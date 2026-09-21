import ChevronLeftIcon from '@/assets/icons/ChevronLeftL.svg?react';
import CloseIcon from '@/assets/icons/CloseM.svg?react';

type DetailPanelHeaderProps = {
  label: string;
  onBack: () => void;
  onClose?: () => void;
};

export function DetailPanelHeader({
  label,
  onBack,
  onClose,
}: DetailPanelHeaderProps) {
  return (
    <div className="flex w-full items-center justify-between pb-3">
      <button
        type="button"
        onClick={onBack}
        className="text-title-3 text-foreground-secondary-lighter flex items-center gap-1 hover:cursor-pointer"
      >
        <ChevronLeftIcon aria-hidden="true" className="size-6" />
        {label}
      </button>
      <button
        type="button"
        onClick={onClose}
        aria-label="닫기"
        className="text-foreground-secondary-lighter hover:cursor-pointer"
      >
        <CloseIcon aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
