import { motion, useReducedMotion } from 'motion/react';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
import { cn } from '@/utils/cn';

export type TrendScoreDistributionProps = {
  counts: [number, number, number, number, number];
  className?: string;
};

const LEVELS = [
  {
    label: '1단계',
    bg: 'bg-foreground-quanternary',
    text: 'text-foreground-secondary-lighter',
  },
  {
    label: '2단계',
    bg: 'bg-foreground-tetiary-lighter',
    text: 'text-foreground-secondary-lighter',
  },
  {
    label: '3단계',
    bg: 'bg-foreground-tetiary',
    text: 'text-foreground-normal-reverse',
  },
  {
    label: '4단계',
    bg: 'bg-foreground-secondary-lighter',
    text: 'text-foreground-normal-reverse',
  },
  {
    label: '5단계',
    bg: 'bg-foreground-secondary',
    text: 'text-foreground-normal-reverse',
  },
] as const;

export function TrendScoreDistribution({
  counts,
  className,
}: TrendScoreDistributionProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'bg-background-normal flex flex-col gap-4 rounded-b-2xl px-6 py-5',
        className
      )}
    >
      <p className="text-title-5 text-foreground-secondary">
        Trend Score 강도 분포
      </p>
      <motion.div
        className="flex items-center"
        initial={reduceMotion ? false : { clipPath: 'inset(0 100% 0 0)' }}
        animate={{ clipPath: 'inset(0 0% 0 0)' }}
        transition={{ duration: HOME_REVEAL_DURATION, ease: 'easeOut' }}
      >
        {LEVELS.map((level, index) => (
          <div
            key={level.label}
            className={cn(
              'flex items-center px-2.5 py-1',
              level.bg,
              index === 0 && 'rounded-l-md',
              index === LEVELS.length - 1 && 'rounded-r-md'
            )}
            style={{ flex: `${counts[index] || 1} 0 0%` }}
          >
            <p className={cn('text-body-4 whitespace-nowrap', level.text)}>
              {level.label} · {counts[index]}
            </p>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
