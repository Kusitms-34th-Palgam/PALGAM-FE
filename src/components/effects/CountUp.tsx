import { useEffect, useRef } from 'react';
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { cn } from '@/utils/cn';

type CountUpProps = {
  to: number;
  from?: number;
  duration?: number;
  className?: string;
};

// React Bits CountUp(정수·증가 방향만 남김). 글꼴·색은 부모에서 상속한다
export function CountUp({
  to,
  from = 0,
  duration = 0.7,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(from);
  const springValue = useSpring(motionValue, {
    damping: 20 + 40 / duration,
    stiffness: 100 / duration,
  });
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (ref.current) ref.current.textContent = String(from);
  }, [from]);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) springValue.jump(to);
    else motionValue.set(to);
  }, [isInView, reduceMotion, to, motionValue, springValue]);

  useEffect(
    () =>
      springValue.on('change', (latest) => {
        if (ref.current) ref.current.textContent = String(Math.round(latest));
      }),
    [springValue]
  );

  return (
    <span className={cn('inline-block', className)}>
      <span className="sr-only">{to}</span>
      <span ref={ref} aria-hidden="true" />
    </span>
  );
}
