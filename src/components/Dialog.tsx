import { useId } from 'react';
import { SolidButton } from '@/components/SolidButton';
import { TextButton } from '@/components/TextButton';
import { cn } from '@/utils/cn';

type DialogBaseProps = {
  title: string;
  description: string;
  className?: string;
};

type DialogProps =
  | (DialogBaseProps & {
      type: 'SolidButton';
      onClose: () => void;
      confirmText: string;
      onConfirm: () => void;
    })
  | (DialogBaseProps & {
      type: 'TextButton';
      confirmText: string;
      onConfirm: () => void;
    });

export function Dialog(props: DialogProps) {
  const { title, description, className } = props;
  const titleId = useId();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className={cn(
        'bg-background-normal flex w-[325px] flex-col items-start gap-4 rounded-lg px-5 py-6',
        className
      )}
    >
      <div className="flex w-full flex-col items-start gap-1">
        <p id={titleId} className="text-body-1 text-foreground-normal w-full">
          {title}
        </p>
        <p className="text-body-3 text-foreground-secondary w-full">
          {description}
        </p>
      </div>
      {props.type === 'SolidButton' ? (
        <div className="flex w-full items-center gap-1.5">
          <SolidButton
            variant="secondary"
            size="M"
            leftIcon={false}
            rightIcon={false}
            className="flex-1"
            onClick={props.onClose}
          >
            취소
          </SolidButton>
          <SolidButton
            variant="primary"
            size="M"
            leftIcon={false}
            rightIcon={false}
            className="flex-1"
            onClick={props.onConfirm}
          >
            {props.confirmText}
          </SolidButton>
        </div>
      ) : (
        <div className="flex w-full items-center justify-end">
          <TextButton
            variant="secondary"
            size="L"
            leftIcon={false}
            rightIcon={false}
            onClick={props.onConfirm}
          >
            {props.confirmText}
          </TextButton>
        </div>
      )}
    </div>
  );
}
