import type { MegaTrend } from './blockDetail';
import type { BusinessDivision } from '@/types/businessDivision';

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
  // ponytail: 백엔드 확인값은 'LIVING'뿐 — 나머지 코드는 BusinessDivision enum 값으로 가정. 협의 후 어긋나면 매핑 추가
  businessDivision: BusinessDivision;
  megaTrends: MegaTrend[];
  keywords: string[];
  overallScore: number;
  scoreStatus: string;
  bookmarked: boolean;
  commentCount: number;
  analyzedAt: string;
};
