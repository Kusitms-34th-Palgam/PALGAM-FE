import type { RelationType } from '@/types/relationType';

// 최근 본 블록 목록 조회(user 도메인) 응답의 개별 항목.
export type RecentView = {
  blockId: number;
  title: string;
  relationType: RelationType;
  overallScore: number;
  keywords: string[];
  isBookmarked: boolean;
  viewedAt: string;
};

export type RecentViewListResponse = {
  success: boolean;
  data: RecentView[];
};
