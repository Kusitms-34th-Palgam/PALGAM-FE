import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// tokens.css의 커스텀 텍스트 크기 토큰(text-title-5 등)을 tailwind-merge가
// 텍스트 색상 유틸리티로 오인해 text-foreground-* 클래스와 충돌시키는 문제 방지
const CUSTOM_TEXT_SIZES = [
  'display-1',
  'display-2',
  'display-3',
  'display-4',
  'display-5',
  'display-6',
  'display-7',
  'heading-1',
  'heading-2',
  'heading-3',
  'heading-3-r',
  'title-1',
  'title-2',
  'title-3',
  'title-4',
  'title-5',
  'title-6',
  'body-1',
  'body-2',
  'body-3',
  'body-4',
  'body-5',
  'caption-1',
  'caption-2',
];

const customTwMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': CUSTOM_TEXT_SIZES.map((size) => `text-${size}`),
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return customTwMerge(clsx(inputs));
}
