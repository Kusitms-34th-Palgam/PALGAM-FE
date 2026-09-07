import { cn } from '@/utils/cn';

type SingleBadgeProperty = '미래사업' | '혁신사업' | '안정사업' | '확장사업';
type SingleBadgeSize = 'M' | 'S';
type SingleBadgeTone = 'Strong' | 'Natural';

// Tailwind는 정적 클래스 문자열만 스캔하므로 색상별 전체 클래스명을 그대로 나열한다.
const PROPERTY_STYLE: Record<
  SingleBadgeProperty,
  { bgStrong: string; bgNatural: string; text: string }
> = {
  미래사업: {
    bgStrong: 'bg-background-pink-darker',
    bgNatural: 'bg-background-pink-lighter',
    text: 'text-foreground-pink',
  },
  혁신사업: {
    bgStrong: 'bg-background-green-darker',
    bgNatural: 'bg-background-green-lighter',
    text: 'text-foreground-green',
  },
  안정사업: {
    bgStrong: 'bg-background-yellow-darker',
    bgNatural: 'bg-background-yellow-lighter',
    text: 'text-foreground-yellow',
  },
  확장사업: {
    bgStrong: 'bg-background-blue-darker',
    bgNatural: 'bg-background-blue-lighter',
    text: 'text-foreground-blue',
  },
};

const SIZE_STYLE: Record<SingleBadgeSize, string> = {
  M: 'h-8 text-body-1',
  S: 'h-6 text-body-4',
};

type SingleBadgeProps = {
  property: SingleBadgeProperty;
  size?: SingleBadgeSize;
  tone?: SingleBadgeTone;
  className?: string;
};

export function SingleBadge({
  property,
  size = 'M',
  tone = 'Strong',
  className,
}: SingleBadgeProps) {
  const style = PROPERTY_STYLE[property];

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded px-2 whitespace-nowrap',
        SIZE_STYLE[size],
        tone === 'Strong' ? style.bgStrong : style.bgNatural,
        tone === 'Strong' ? 'text-foreground-normal-reverse' : style.text,
        className
      )}
    >
      {property}
    </span>
  );
}
