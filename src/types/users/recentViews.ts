import type { BusinessDivision } from '@/types/businessDivision';

// 최근 본 블록 목록 조회(GET /users/me/recent-signals) 응답의 개별 항목.
export type RecentView = {
  blockId: number;
  title: string;
  businessDivision: BusinessDivision;
  overallScore: number;
  keywords: string[];
  isBookmarked: boolean;
  viewedAt: string;
};

export type RecentViewListResponse = {
  success: boolean;
  data: RecentView[];
};
