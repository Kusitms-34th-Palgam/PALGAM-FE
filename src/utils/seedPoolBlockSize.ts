import type { BlockSize } from '@/types/seed-pool/seed';

// 트렌드 강도 → 블록 크기 구간. plan_spec §2 [미정] — 백엔드 계약 확정 시 교체.
export function scoreToBlockSize(score: number | null): BlockSize {
  if (score == null) return 'xs';
  if (score >= 90) return 'xl';
  if (score >= 80) return 'l';
  if (score >= 65) return 'm';
  if (score >= 45) return 's';
  return 'xs';
}
