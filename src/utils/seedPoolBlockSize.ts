import type { BlockSize } from '@/types/seed-pool/seed';

// 트렌드 강도 → 블록 크기 구간. plan_spec §2 [미정] — 백엔드 계약 확정 시 교체.
export function scoreToBlockSize(score: number | null): BlockSize {
  if (score == null) return 'xs';
  if (score >= 74) return 'xl';
  if (score >= 64) return 'l';
  if (score >= 51) return 'm';
  if (score >= 37) return 's';
  return 'xs';
}
