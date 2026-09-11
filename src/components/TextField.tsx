import { useEffect, useRef, useState } from 'react';
import HideMIcon from '@/assets/icons/HideM.svg?react';
import SearchMagnifyingMIcon from '@/assets/icons/SearchMagnifyingM.svg?react';
import ShowMIcon from '@/assets/icons/ShowM.svg?react';
import { cn } from '@/utils/cn';

type TextFieldSize = 'M' | 'S';

type TextFieldState = 'default' | 'error' | 'select' | 'input';

type TextFieldSharedProps = {
  size?: TextFieldSize;
  state?: TextFieldState;
  icon?: boolean;
  containerClassName?: string;
};

type TextFieldSingleLineProps = TextFieldSharedProps & {
  multiline?: false;
  passwordToggle?: boolean;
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

const containerStateStyles: Record<TextFieldState, string> = {
  default: 'bg-background-secondary-darker',
  input: 'bg-background-secondary-darker',
  error: 'bg-background-normal border border-border-primary',
  select: 'bg-background-normal border border-border-quanternary',
};

const textStateStyles: Record<TextFieldState, string> = {
  default: 'text-foreground-normal placeholder:text-foreground-tetiary',
  input: 'text-foreground-normal placeholder:text-foreground-tetiary',
  error: 'text-foreground-primary placeholder:text-foreground-primary',
  select: 'text-foreground-normal placeholder:text-foreground-normal',
};

export function TextField(props: TextFieldProps) {
  const {
    size = 'M',
    state = 'default',
    icon,
    containerClassName,
    className,
    ...rest
  } = props;
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const [passwordVisible, setPasswordVisible] = useState(false);

  // 자동 높이 조절: 내용이 늘어나면 스크롤 대신 textarea 자체가 커지도록 함
  useEffect(() => {
    const el = textareaRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }, [rest.value]);

  const fieldClassName = cn(
    'min-w-0 flex-1 bg-transparent outline-none',
    textSizeStyles[size],
    textStateStyles[state],
    className
  );

  const containerClassNames = cn(
    'flex w-76 items-center gap-1 rounded px-4',
    containerSizeStyles[size],
    containerStateStyles[state],
    containerClassName
  );

  if (rest.multiline) {
    const { multiline, ...textareaProps } = rest;
    return (
      <div className={containerClassNames}>
        {(icon ?? true) && (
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

  const { multiline, type, passwordToggle, ...inputProps } = rest;
  const resolvedType = passwordToggle
    ? passwordVisible
      ? 'text'
      : 'password'
    : (type ?? 'text');
  const showIcon = icon ?? !passwordToggle;
  return (
    <div className={containerClassNames}>
      {showIcon && (
        <SearchMagnifyingMIcon
          aria-hidden="true"
          className="text-foreground-tetiary size-5 shrink-0"
        />
      )}
      <input type={resolvedType} className={fieldClassName} {...inputProps} />
      {passwordToggle && (
        <button
          type="button"
          onClick={() => setPasswordVisible((prev) => !prev)}
          aria-label={passwordVisible ? '비밀번호 숨기기' : '비밀번호 보이기'}
          className="shrink-0"
        >
          {passwordVisible ? (
            <ShowMIcon
              aria-hidden="true"
              className="text-foreground-tetiary size-5"
            />
          ) : (
            <HideMIcon
              aria-hidden="true"
              className="text-foreground-tetiary size-5"
            />
          )}
        </button>
      )}
    </div>
  );
}
