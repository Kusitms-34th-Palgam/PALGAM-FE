import type { SeedPoolProperty } from '@/types/seed-pool/property';

// FUTURE->INNOVATION->EXPANSION->STABLE(pink->green->blue->yellow) 순서로 나열해야 하는 화면에서 공통으로 사용한다.
export const SEED_POOL_PROPERTY_ORDER: SeedPoolProperty[] = [
  'FUTURE',
  'INNOVATION',
  'EXPANSION',
  'STABLE',
];

// Tailwind는 정적 클래스 문자열만 스캔하므로 색상별 전체 클래스명을 그대로 나열한다.
export const SEED_POOL_PROPERTY_STYLE: Record<
  SeedPoolProperty,
  { base: string; lighter: string; darker: string; text: string }
> = {
  FUTURE: {
    base: 'bg-background-pink',
    lighter: 'bg-background-pink-lighter',
    darker: 'bg-background-pink-darker',
    text: 'text-foreground-pink',
  },
  INNOVATION: {
    base: 'bg-background-green',
    lighter: 'bg-background-green-lighter',
    darker: 'bg-background-green-darker',
    text: 'text-foreground-green',
  },
  STABLE: {
    base: 'bg-background-yellow',
    lighter: 'bg-background-yellow-lighter',
    darker: 'bg-background-yellow-darker',
    text: 'text-foreground-yellow',
  },
  EXPANSION: {
    base: 'bg-background-blue',
    lighter: 'bg-background-blue-lighter',
    darker: 'bg-background-blue-darker',
    text: 'text-foreground-blue',
  },
};
