import type { SeedPoolProperty } from '@/types/seed-pool/property';

// Tailwind는 정적 클래스 문자열만 스캔하므로 색상별 전체 클래스명을 그대로 나열한다.
export const SEED_POOL_PROPERTY_STYLE: Record<
  SeedPoolProperty,
  { base: string; lighter: string; darker: string; text: string }
> = {
  미래사업: {
    base: 'bg-background-pink',
    lighter: 'bg-background-pink-lighter',
    darker: 'bg-background-pink-darker',
    text: 'text-foreground-pink',
  },
  혁신사업: {
    base: 'bg-background-green',
    lighter: 'bg-background-green-lighter',
    darker: 'bg-background-green-darker',
    text: 'text-foreground-green',
  },
  안정사업: {
    base: 'bg-background-yellow',
    lighter: 'bg-background-yellow-lighter',
    darker: 'bg-background-yellow-darker',
    text: 'text-foreground-yellow',
  },
  확장사업: {
    base: 'bg-background-blue',
    lighter: 'bg-background-blue-lighter',
    darker: 'bg-background-blue-darker',
    text: 'text-foreground-blue',
  },
};
