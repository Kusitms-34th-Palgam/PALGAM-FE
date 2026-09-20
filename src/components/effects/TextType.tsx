import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { animate } from 'motion/react';
import { cn } from '@/utils/cn';

type TextTypeProps = {
  text: string;
  duration?: number;
  showCursor?: boolean;
  className?: string;
};

const prefersReducedMotion = () =>
  window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

// React Bits TextType(단일 문장·1회 타이핑만 남김). 글꼴·색·자간은 부모에서 상속한다
// 글자 수와 무관하게 duration(초)에 정확히 끝나도록 글자당 속도를 시간에서 역산한다
export function TextType({
  text,
  duration = 2,
  showCursor = true,
  className,
}: TextTypeProps) {
  const cursorRef = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);
  const [prevText, setPrevText] = useState(text);
  const chars = Array.from(text);
  const reduceMotion = prefersReducedMotion();

  if (prevText !== text) {
    setPrevText(text);
    setCount(0);
  }

  // setTimeout 체인은 틱마다 리렌더 지연이 누적돼 duration을 못 지키므로 경과 시간으로 글자 수를 구동한다
  useEffect(() => {
    if (reduceMotion || chars.length === 0) return;

    const controls = animate(0, chars.length, {
      duration,
      ease: 'linear',
      onUpdate: (latest) => setCount(Math.floor(latest)),
    });
    return () => controls.stop();
  }, [text, chars.length, duration, reduceMotion]);

  useEffect(() => {
    if (!showCursor || reduceMotion) return;

    const ctx = gsap.context(() => {
      gsap.to(cursorRef.current, {
        opacity: 0,
        duration: 0.5,
        repeat: -1,
        yoyo: true,
        ease: 'power2.inOut',
      });
    });

    return () => ctx.revert();
  }, [showCursor, reduceMotion]);

  const typed = chars.slice(0, reduceMotion ? chars.length : count).join('');

  return (
    <span
      className={cn('relative inline-block whitespace-pre-wrap', className)}
    >
      {/* 전체 문장을 투명하게 깔아 타이핑 중 줄바꿈·높이가 흔들리지 않게 하고 스크린리더에도 전체 문장을 읽힌다 */}
      <span className="opacity-0">{text}</span>
      <span aria-hidden="true" className="absolute inset-0">
        {typed}
        {showCursor && (
          <span ref={cursorRef} className="ml-px inline-block">
            |
          </span>
        )}
      </span>
    </span>
  );
}
