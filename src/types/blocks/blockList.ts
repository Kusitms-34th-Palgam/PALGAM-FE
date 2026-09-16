import type { MegaTrend } from './blockDetail';
import type { SeedPoolProperty } from '@/types/seed-pool/property';

// 블록 목록 조회(GET /blocks) 응답. 백엔드가 준 예시를 그대로 타입화한다.
export type BlockListResponse = {
  success: boolean;
  data: BlockList;
};

export type BlockList = {
  items: BlockListItem[];
  totalCount: number;
  page: number;
  size: number;
  assessmentNotice: string | null;
};

export type BlockListItem = {
  id: number;
  title: string;
  summary: string;
  businessDivision: string;
  megaTrends: MegaTrend[];
  relationType: SeedPoolProperty;
  keywords: string[];
  overallScore: number;
  scoreStatus: string;
  bookmarked: boolean;
  commentCount: number;
  analyzedAt: string;
};
