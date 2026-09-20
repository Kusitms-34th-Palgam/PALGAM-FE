import { motion, useReducedMotion } from 'motion/react';
import { CountUp } from '@/components/effects/CountUp';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
import { cn } from '@/utils/cn';

type HeatmapItemLevel = 1 | 2 | 3 | 4 | 5;

type HeatmapItemProps = {
  number: number;
  level: HeatmapItemLevel;
  className?: string;
};

const backgroundStyles: Record<HeatmapItemLevel, string> = {
  1: 'bg-red-050',
  2: 'bg-red-200',
  3: 'bg-red-300',
  4: 'bg-red-600',
  5: 'bg-red-900',
};

const textStyles: Record<HeatmapItemLevel, string> = {
  1: 'text-foreground-secondary',
  2: 'text-foreground-secondary',
  3: 'text-foreground-normal-reverse',
  4: 'text-foreground-normal-reverse',
  5: 'text-foreground-normal-reverse',
};

export function HeatmapItem({ number, level, className }: HeatmapItemProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div
      className={cn(
        'bg-red-050 relative flex h-[42px] w-18 items-center justify-center rounded-[5px]',
        className
      )}
    >
      <motion.div
        className={cn(
          'absolute inset-0 rounded-[inherit]',
          backgroundStyles[level]
        )}
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: HOME_REVEAL_DURATION, ease: 'easeOut' }}
      />
      <p className={cn('text-body-3 relative text-center', textStyles[level])}>
        <CountUp to={number} duration={HOME_REVEAL_DURATION} />
      </p>
    </div>
  );
}
