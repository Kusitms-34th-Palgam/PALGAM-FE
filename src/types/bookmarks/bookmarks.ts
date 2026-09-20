import type { LgConnection } from '@/types/blocks/blockDetail';
import type { BusinessDivision } from '@/types/businessDivision';

// 북마크 목록 조회(GET /bookmarks) 응답의 개별 항목.
export type Bookmark = {
  id: number;
  title: string;
  businessDivision: BusinessDivision;
  keywords: string[];
  lgConnection: LgConnection;
};

export type BookmarkListResponse = {
  success: boolean;
  data: {
    items: Bookmark[];
    totalCount: number;
  };
};
