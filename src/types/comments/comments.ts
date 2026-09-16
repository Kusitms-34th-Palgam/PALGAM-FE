// 블록 코멘트 하나의 모양 — 블록 상세 응답(comments.items)과 전체 코멘트 목록 조회 응답이 공유한다.
// blockId·blockTitle은 전체 코멘트함(CommentCardRightSidebar)에서 원본 블록으로 이동할 때 쓰인다.
export type BlockComment = {
  id: number;
  blockId: number;
  blockTitle: string;
  authorName: string;
  content: string;
  createdAt: string;
  isDeletable: boolean;
};

// 블록 코멘트 목록 조회(GET /blocks/{blockId}/comments) 응답.
export type BlockCommentListResponse = {
  success: boolean;
  data: {
    items: BlockComment[];
    totalCount: number;
  };
};
