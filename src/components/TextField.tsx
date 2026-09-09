import { useEffect, useRef } from 'react';
import SearchMagnifyingMIcon from '@/assets/icons/SearchMagnifyingM.svg?react';
import { cn } from '@/utils/cn';

type TextFieldSize = 'M' | 'S';

type TextFieldSharedProps = {
  size?: TextFieldSize;
  icon?: boolean;
  containerClassName?: string;
};

type TextFieldSingleLineProps = TextFieldSharedProps & {
  multiline?: false;
} & Omit<React.ComponentProps<'input'>, 'size' | 'ref'>;

type TextFieldMultilineProps = TextFieldSharedProps & {
  multiline: true;
} & Omit<React.ComponentProps<'textarea'>, 'size' | 'ref'>;

type TextFieldProps = TextFieldSingleLineProps | TextFieldMultilineProps;

const containerSizeStyles: Record<TextFieldSize, string> = {
  M: 'py-2.5',
  S: 'py-2',
};

const textSizeStyles: Record<TextFieldSize, string> = {
  M: 'text-body-2',
  S: 'text-body-4',
};

export function TextField(props: TextFieldProps) {
  const {
    size = 'M',
    icon = true,
    containerClassName,
    className,
    ...rest
  } = props;
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 자동 높이 조절: 내용이 늘어나면 스크롤 대신 textarea 자체가 커지도록 함
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [rest.value]);

  const fieldClassName = cn(
    'text-foreground-normal placeholder:text-foreground-tetiary min-w-0 flex-1 bg-transparent outline-none',
    textSizeStyles[size],
    className
  );

  const containerClassNames = cn(
    'bg-background-secondary-darker flex w-76 items-center gap-1 rounded px-4',
    containerSizeStyles[size],
    containerClassName
  );

  if (rest.multiline) {
    const { multiline, ...textareaProps } = rest;
    return (
      <div className={containerClassNames}>
        {icon && (
          <SearchMagnifyingMIcon
            aria-hidden="true"
            className="text-foreground-tetiary size-5 shrink-0"
          />
        )}
        <textarea
          ref={textareaRef}
          rows={1}
          className={cn(fieldClassName, 'resize-none')}
          {...textareaProps}
        />
      </div>
    );
  }

  const { multiline, type, ...inputProps } = rest;
  return (
    <div className={containerClassNames}>
      {icon && (
        <SearchMagnifyingMIcon
          aria-hidden="true"
          className="text-foreground-tetiary size-5 shrink-0"
        />
      )}
      <input type={type ?? 'text'} className={fieldClassName} {...inputProps} />
    </div>
  );
}
