import type { BusinessDivision } from '@/types/businessDivision';

// 사이드바·필터 목록 등 사업부를 나열하는 화면에서 공통으로 사용하는 순서(키친→리빙→빌트인/쿠킹→부품).
export const BUSINESS_DIVISION_ORDER: BusinessDivision[] = [
  'KITCHEN_SOLUTION',
  'LIVING_SOLUTION',
  'BUILTIN_COOKING',
  'COMPONENT_SOLUTION',
];

// Tailwind는 정적 클래스 문자열만 스캔하므로 색상별 전체 클래스명을 그대로 나열한다.
export const BUSINESS_DIVISION_STYLE: Record<
  BusinessDivision,
  { base: string; lighter: string; darker: string; text: string }
> = {
  KITCHEN_SOLUTION: {
    base: 'bg-background-pink',
    lighter: 'bg-background-pink-lighter',
    darker: 'bg-background-pink-darker',
    text: 'text-foreground-pink',
  },
  LIVING_SOLUTION: {
    base: 'bg-background-green',
    lighter: 'bg-background-green-lighter',
    darker: 'bg-background-green-darker',
    text: 'text-foreground-green',
  },
  BUILTIN_COOKING: {
    base: 'bg-background-yellow',
    lighter: 'bg-background-yellow-lighter',
    darker: 'bg-background-yellow-darker',
    text: 'text-foreground-yellow',
  },
  COMPONENT_SOLUTION: {
    base: 'bg-background-blue',
    lighter: 'bg-background-blue-lighter',
    darker: 'bg-background-blue-darker',
    text: 'text-foreground-blue',
  },
};
