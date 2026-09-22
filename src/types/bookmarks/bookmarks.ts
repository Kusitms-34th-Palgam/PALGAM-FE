import type { BusinessDivision } from '@/types/businessDivision';

// 북마크 목록 조회(GET /bookmarks) 응답의 개별 항목.
export type Bookmark = {
  id: number;
  title: string;
  businessDivision: BusinessDivision;
  keywords: string[];
  // null이면 미산출
  overallScore: number | null;
  // 블록 목록과 동일한 전체 데이터 기준 잠정평가 안내 문구. 해당 조건이 없으면 null
  assessmentNotice: string | null;
};

// keyword는 북마크 검색어 — 검색 UI 연동은 이후 범위
export type BookmarkListParams = {
  keyword?: string;
};

export type BookmarkListResponse = {
  success: boolean;
  data: {
    items: Bookmark[];
    totalCount: number;
  };
};
