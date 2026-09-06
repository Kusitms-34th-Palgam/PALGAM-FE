import WavyCheckMIcon from '@/assets/icons/multicolor/WavyCheckM.svg?react';
import { cn } from '@/utils/cn';

type ToastProps = {
  text: string;
  buttonText?: string;
  url?: string;
  showLeftIcon?: boolean;
  className?: string;
};

export function Toast({
  text,
  buttonText = '이동',
  url,
  showLeftIcon = true,
  className,
}: ToastProps) {
  const hasButton = Boolean(url);

  return (
    <div
      className={cn(
        'bg-background-normal-inverse-alpha-50 flex items-center rounded-[6px]',
        showLeftIcon && hasButton && 'px-3 py-2',
        showLeftIcon && !hasButton && 'gap-1.5 px-5 py-3',
        !showLeftIcon && hasButton && 'gap-5 py-2 pr-2 pl-5',
        !showLeftIcon && !hasButton && 'gap-5 px-5 py-3',
        className
      )}
    >
      {showLeftIcon && (
        <WavyCheckMIcon
          aria-hidden="true"
          className={cn(
            'text-background-green size-5 shrink-0',
            hasButton && 'mr-1.5'
          )}
        />
      )}
      <p
        className={cn(
          'text-body-2 text-foreground-normal-reverse whitespace-nowrap',
          showLeftIcon && hasButton && 'mr-5'
        )}
      >
        {text}
      </p>
      {hasButton && (
        <a
          href={url}
          className="text-title-4 text-foreground-normal bg-background-secondary flex h-8 min-w-[60px] shrink-0 items-center justify-center rounded-[4px] px-[10px]"
        >
          {buttonText}
        </a>
      )}
    </div>
  );
}
