import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import { SEED_POOL_PROPERTY_STYLE } from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';

type SingleBadgeSize = 'M' | 'S';
type SingleBadgeTone = 'Strong' | 'Natural';

const SIZE_STYLE: Record<SingleBadgeSize, string> = {
  M: 'h-8 text-body-1',
  S: 'h-6 text-body-4',
};

type SingleBadgeProps = {
  property: SeedPoolProperty;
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
  const style = SEED_POOL_PROPERTY_STYLE[property];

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
      {SEED_POOL_PROPERTY_LABEL[property]}
    </span>
  );
}
