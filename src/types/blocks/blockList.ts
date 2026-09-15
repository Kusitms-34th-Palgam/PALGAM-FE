import type { MegaTrend } from './blockDetail';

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
  // 확인된 값: 'INNOVATION' — blockDetail.ts와 동일한 제약, 나머지 코드 미확정
  relationType: 'INNOVATION';
  keywords: string[];
  overallScore: number;
  scoreStatus: string;
  bookmarked: boolean;
  commentCount: number;
  analyzedAt: string;
};
