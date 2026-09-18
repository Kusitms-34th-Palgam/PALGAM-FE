import type { SeedPoolProperty } from '@/types/seed-pool/property';

export type BlockSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export type Seed = {
  id: string;
  name: string;
  score: number;
  category: string;
  product: string;
  property: SeedPoolProperty;
  // ponytail: 포지셔닝 맵 사분면 배치용 임시 필드 — 백엔드 필드명·응답 위치(목록/상세/전용 API)
  // 미확정이라 옵셔널로 둔다. 확정되면 실제 응답 타입 → Seed 매퍼로 옮긴다.
  marketabilityScore?: number;
  lgOpportunityScore?: number;
};
