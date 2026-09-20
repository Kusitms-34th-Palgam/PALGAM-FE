import { useLayoutEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { gsap } from 'gsap';

type AnimatedContentProps = {
  children: ReactNode;
  distance?: number;
  duration?: number;
  delay?: number;
  disabled?: boolean;
  className?: string;
};

// React Bits AnimatedContent(mount·vertical·fade+slide만 남김, ScrollTrigger 제외)
export function AnimatedContent({
  children,
  distance = 16,
  duration = 0.5,
  delay = 0,
  disabled = false,
  className,
}: AnimatedContentProps) {
  const ref = useRef<HTMLDivElement>(null);

  // useEffect면 첫 페인트에서 완성된 콘텐츠가 한 프레임 보였다 사라지므로 페인트 전에 시작 상태를 적용한다
  useLayoutEffect(() => {
    if (
      disabled ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    )
      return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: distance,
        opacity: 0,
        duration,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });
    }, ref);

    return () => ctx.revert();
  }, [distance, duration, delay, disabled]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
