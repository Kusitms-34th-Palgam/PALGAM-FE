import type { SeedPoolProperty } from '@/types/seed-pool/property';

// relationType 영문 코드는 INNOVATION만 백엔드에서 확인됨 — 나머지 3개 코드 확정되면 채운다.
export const RELATION_TYPE_TO_PROPERTY: Record<'INNOVATION', SeedPoolProperty> =
  {
    INNOVATION: '혁신사업',
  };
