// 블록 코멘트 하나의 모양
export type BlockComment = {
  id: number;
  blockId: number;
  blockTitle: string;
  authorName: string;
  content: string;
  createdAt: string;
  isDeletable: boolean;
};

// 코멘트 목록 조회(GET /comments) 쿼리 파라미터. blockId를 생략하면 전체 블록의 코멘트를 조회한다.
export type CommentListParams = {
  blockId?: number;
};

export type CommentListResponse = {
  success: boolean;
  data: {
    items: BlockComment[];
    totalCount: number;
  };
};

// 코멘트 삭제(DELETE /comments/{commentId}) 응답.
export type DeleteCommentResponse = {
  success: boolean;
};

// 코멘트 작성(POST /comments) 요청·응답.
export type CreateCommentRequest = {
  blockId: number;
  content: string;
};

export type CreateCommentResponse = {
  success: boolean;
  data: {
    id: number;
  };
};
