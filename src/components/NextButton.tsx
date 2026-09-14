import ChevronRightIcon from '@/assets/icons/ChevronRightM.svg?react';
import { cn } from '@/utils/cn';

type NextButtonProps = React.ComponentProps<'button'>;

export function NextButton({
  type = 'button',
  className,
  disabled,
  ...rest
}: NextButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled}
      className={cn(
        'bg-background-normal hover:bg-background-secondary active:bg-background-secondary-darker flex size-[30px] items-center justify-center rounded-full shadow-[0px_4px_10px_0px_rgba(0,0,0,0.1)]',
        className
      )}
      {...rest}
    >
      <ChevronRightIcon className="text-foreground-normal size-5" />
    </button>
  );
}
