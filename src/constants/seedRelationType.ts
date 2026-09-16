import type { SeedPoolProperty } from '@/types/seed-pool/property';
import type { RelationType } from '@/types/relationType';

export const RELATION_TYPE_TO_PROPERTY: Record<RelationType, SeedPoolProperty> =
  {
    FUTURE: '미래사업',
    INNOVATION: '혁신사업',
    STABLE: '안정사업',
    EXPANSION: '확장사업',
  };
