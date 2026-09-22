import type { MegaTrend } from './blockDetail';
import type { BusinessDivision } from '@/types/businessDivision';

// 블록 목록 조회(GET /blocks) 응답. 백엔드가 준 예시를 그대로 타입화한다.
export type BlockListResponse = {
  success: boolean;
  data: BlockList;
};

export type BlockListParams = {
  page?: number;
  size?: number;
  keyword?: string;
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
  businessDivision: BusinessDivision;
  megaTrends: MegaTrend[];
  relationType: string | null;
  keywords: string[];
  // null이면 미산출, 0은 측정된 값
  overallScore: number | null;
  // 1.00 미만이면 일부 축만 반영된 부분 점수
  coverage: number | null;
  scoreStatus: 'PENDING' | 'PARTIAL' | 'READY' | 'NOT_COMPARABLE';
  bookmarked: boolean;
  commentCount: number;
  analyzedAt: string;
};
