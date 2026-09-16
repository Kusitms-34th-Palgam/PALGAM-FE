// 블록 코멘트 하나의 모양 — 블록 상세 응답(comments.items)과 코멘트 목록 조회 응답이 공유한다.
// TODO: 코멘트가 트렌드맵 전체 코멘트함(CommentCardRightSidebar)에 노출될 때, 클릭 시 원본
// 블록 상세로 이동하려면 blockId(number)·blockTitle(string) 필드가 필요하다. 지금 명세엔 없어
// helpers.ts의 toCommentItems가 CommentItem의 url/linkText를 채우지 못하는 상태.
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
