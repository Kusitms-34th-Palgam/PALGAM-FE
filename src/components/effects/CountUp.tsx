import { useEffect, useRef } from 'react';
import {
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
} from 'motion/react';
import { cn } from '@/utils/cn';

type CountUpProps = {
  to: number;
  from?: number;
  duration?: number;
  className?: string;
};

// React Bits CountUp(정수·증가 방향만 남김). 글꼴·색은 부모에서 상속한다
// 스프링은 안착 시간이 to 크기에 따라 달라져 다른 효과와 끝을 맞출 수 없으므로 duration에 정확히 끝나는 tween을 쓴다
export function CountUp({
  to,
  from = 0,
  duration = 0.7,
  className,
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(from);
  const isInView = useInView(ref, { once: true });
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (ref.current) ref.current.textContent = String(from);
  }, [from]);

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      motionValue.set(to);
      return;
    }

    const controls = animate(motionValue, to, { duration, ease: 'easeOut' });
    return () => controls.stop();
  }, [isInView, reduceMotion, to, duration, motionValue]);

  useEffect(
    () =>
      motionValue.on('change', (latest) => {
        if (ref.current) ref.current.textContent = String(Math.round(latest));
      }),
    [motionValue]
  );

  return (
    <span className={cn('inline-block', className)}>
      <span className="sr-only">{to}</span>
      <span ref={ref} aria-hidden="true" />
    </span>
  );
}
