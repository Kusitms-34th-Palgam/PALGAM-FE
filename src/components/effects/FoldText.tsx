import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { cn } from '@/utils/cn';

type FoldTextProps = {
  text: string;
  duration?: number;
  totalDuration?: number;
  className?: string;
};

const FOLD_ANGLE = -92;
const CREASE_SHADING = 0.55;

// React Bits FoldText(mount·char·top hinge만 남김). 글꼴·색·자간은 부모에서 상속한다
// 마지막 글자까지 접히는 데 걸리는 총 시간이 totalDuration이 되도록 글자 간격을 역산한다
export function FoldText({
  text,
  duration = 0.65,
  totalDuration = 1.9,
  className,
}: FoldTextProps) {
  const rootRef = useRef<HTMLSpanElement>(null);
  const pieceCount = Array.from(text).length;
  const stagger =
    pieceCount > 1
      ? Math.max(0, (totalDuration - duration) / (pieceCount - 1))
      : 0;

  // useEffect면 첫 페인트에서 완성된 글자가 한 프레임 보였다 접히므로 페인트 전에 시작 상태를 적용한다
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia?.(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-fold-piece]',
        {
          opacity: 0,
          rotateX: reduceMotion ? 0 : FOLD_ANGLE,
          '--fold-crease': reduceMotion ? 0 : CREASE_SHADING,
        },
        {
          opacity: 1,
          rotateX: 0,
          '--fold-crease': 0,
          duration,
          stagger,
          ease: 'power3.out',
          clearProps: 'willChange',
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, [text, duration, stagger]);

  return (
    <span
      ref={rootRef}
      className={cn('inline-block whitespace-pre-wrap', className)}
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text).map((char, index) => (
          <span
            key={index}
            className="inline-block perspective-[700px] transform-3d"
          >
            <span
              data-fold-piece
              className="relative inline-block origin-top will-change-transform backface-hidden transform-3d after:pointer-events-none after:absolute after:inset-[-0.08em_-0.02em] after:rounded-[0.08em] after:bg-[linear-gradient(180deg,rgba(0,0,0,0.58)_0%,rgba(0,0,0,0.22)_42%,rgba(255,255,255,0.26)_100%)] after:opacity-[var(--fold-crease,0)] after:mix-blend-multiply after:content-['']"
            >
              {char === ' ' ? '\u00A0' : char}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
