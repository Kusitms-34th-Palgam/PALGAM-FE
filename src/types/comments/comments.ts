// 블록 코멘트 하나의 모양 — 블록 상세 응답(comments.items)과 코멘트 목록 조회 응답이 공유한다.
export type BlockComment = {
  id: number;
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
