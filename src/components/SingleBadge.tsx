import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import { BUSINESS_DIVISION_STYLE } from '@/constants/businessDivisionStyle';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';

type SingleBadgeSize = 'M' | 'S';
type SingleBadgeTone = 'Strong' | 'Natural';

const SIZE_STYLE: Record<SingleBadgeSize, string> = {
  M: 'h-8 text-body-1',
  S: 'h-6 text-body-4',
};

type SingleBadgeProps = {
  businessDivision: BusinessDivision;
  size?: SingleBadgeSize;
  tone?: SingleBadgeTone;
  className?: string;
};

export function SingleBadge({
  businessDivision,
  size = 'M',
  tone = 'Strong',
  className,
}: SingleBadgeProps) {
  const style = BUSINESS_DIVISION_STYLE[businessDivision];

  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded px-2 whitespace-nowrap',
        SIZE_STYLE[size],
        tone === 'Strong' ? style.darker : style.lighter,
        tone === 'Strong' ? 'text-foreground-normal-reverse' : style.text,
        className
      )}
    >
      {BUSINESS_DIVISION_LABELS[businessDivision]}
    </span>
  );
}
