import { useEffect, useRef, useState } from 'react';
import PaperPlaneSIcon from '@/assets/icons/PaperPlaneS.svg?react';
import { TextField } from '@/components/TextField';
import { cn } from '@/utils/cn';

type CommentFieldProps = {
  placeholder?: string;
  className?: string;
  value?: string;
  onChange?: (value: string) => void;
  onClick?: () => void;
};

export function CommentField({
  placeholder,
  className,
  value,
  onChange,
  onClick,
}: CommentFieldProps) {
  const hasValue = Boolean(value);
  const fieldWrapperRef = useRef<HTMLDivElement>(null);
  const [isMultiline, setIsMultiline] = useState(false);

  // TextField 내부의 자동 높이 조절 useEffect가 먼저 실행된 뒤(자식이 부모보다 먼저 커밋) 측정하므로
  // 여기서 읽는 scrollHeight는 항상 갱신된 값이다.
  useEffect(() => {
    const textarea = fieldWrapperRef.current?.querySelector('textarea');
    if (!textarea) return;
    const lineHeight = parseFloat(getComputedStyle(textarea).lineHeight);
    setIsMultiline(Math.round(textarea.scrollHeight / lineHeight) > 1);
  }, [value]);

  return (
    <div
      className={cn(
        'flex gap-2',
        isMultiline ? 'items-end' : 'items-center',
        className
      )}
    >
      <div
        ref={fieldWrapperRef}
        className="min-w-0 flex-1"
        onKeyDown={(event) => {
          // 한글 등 조합 중의 Enter는 글자 확정용이라 전송으로 처리하지 않는다
          if (event.key !== 'Enter' || event.shiftKey) return;
          if (event.nativeEvent.isComposing) return;
          event.preventDefault();
          onClick?.();
        }}
      >
        <TextField
          multiline
          icon={false}
          size="S"
          containerClassName="w-full"
          placeholder={placeholder}
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
        />
      </div>
      <button
        type="button"
        aria-label="댓글 전송"
        onClick={onClick}
        className={cn(
          'flex size-6.5 shrink-0 items-center justify-center rounded-full p-1',
          hasValue
            ? 'bg-background-primary cursor-pointer'
            : 'bg-background-tetiary-darker'
        )}
      >
        <PaperPlaneSIcon
          aria-hidden="true"
          className="text-foreground-normal-reverse size-4"
        />
      </button>
    </div>
  );
}
