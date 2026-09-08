import { useId } from 'react';
import { cn } from '@/utils/cn';

type TextareaProps = {
  label?: string;
  containerClassName?: string;
} & React.ComponentProps<'textarea'>;

export function Textarea({
  label,
  containerClassName,
  className,
  id,
  maxLength,
  value,
  ...rest
}: TextareaProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;

  return (
    <div className={cn('flex h-50 w-76 flex-col gap-1.75', containerClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="text-foreground-tetiary text-body-4 w-full"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        maxLength={maxLength}
        value={value}
        className={cn(
          'bg-background-secondary-darker text-foreground-normal placeholder:text-foreground-tetiary text-body-2 min-h-0 flex-1 resize-none rounded px-4 py-2.5 outline-none',
          className
        )}
        {...rest}
      />
      {maxLength != null && (
        <p className="text-foreground-tetiary text-body-2 w-full text-right">
          {String(value ?? '').length}/{maxLength}
        </p>
      )}
    </div>
  );
}
