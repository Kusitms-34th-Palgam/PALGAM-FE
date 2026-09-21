// 블록 북마크 등록(POST /blocks/{blockId}/bookmark) 응답. 이미 북마크된 블록이어도 에러 없이 성공한다.
export type CreateBlockBookmarkResponse = {
  success: boolean;
};
