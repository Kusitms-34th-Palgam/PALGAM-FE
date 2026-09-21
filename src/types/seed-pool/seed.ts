import type { BusinessDivision } from '@/types/businessDivision';

export type BlockSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export type Seed = {
  id: string;
  name: string;
  // null이면 점수 미산출
  score: number | null;
  product?: string;
  businessDivision: BusinessDivision;
  // ponytail: 포지셔닝 맵 사분면 배치용 임시 필드 — 백엔드 필드명·응답 위치(목록/상세/전용 API)
  // 미확정이라 옵셔널로 둔다. 확정되면 실제 응답 타입 → Seed 매퍼로 옮긴다.
  marketabilityScore?: number;
  lgOpportunityScore?: number;
};
