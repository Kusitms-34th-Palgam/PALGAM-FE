import SearchMagnifyingMIcon from '@/assets/icons/SearchMagnifyingM.svg?react';
import { cn } from '@/utils/cn';

type TextFieldSize = 'M' | 'S';

type TextFieldProps = {
  size?: TextFieldSize;
  icon?: boolean;
} & Omit<React.ComponentProps<'input'>, 'size'>;

const containerSizeStyles: Record<TextFieldSize, string> = {
  M: 'py-2.5',
  S: 'py-2',
};

const textSizeStyles: Record<TextFieldSize, string> = {
  M: 'text-body-2',
  S: 'text-body-4',
};

export function TextField({
  size = 'M',
  icon = true,
  type = 'text',
  className,
  ...rest
}: TextFieldProps) {
  return (
    <div
      className={cn(
        'bg-background-secondary-darker flex w-76 items-center gap-1 rounded px-4',
        containerSizeStyles[size]
      )}
    >
      {icon && (
        <SearchMagnifyingMIcon
          aria-hidden="true"
          className="text-foreground-tetiary size-5 shrink-0"
        />
      )}
      <input
        type={type}
        className={cn(
          'text-foreground-normal placeholder:text-foreground-tetiary min-w-0 flex-1 bg-transparent outline-none',
          textSizeStyles[size],
          className
        )}
        {...rest}
      />
    </div>
  );
}
