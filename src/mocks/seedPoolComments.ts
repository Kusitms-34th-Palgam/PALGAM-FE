import type { BlockCommentListResponse } from '@/types/comments/comments';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용. 백엔드가 준 코멘트 목록 조회 응답 예시 그대로 쓴다.
// 프론트 형태로의 매핑은 여기서 하지 않는다 — helpers.ts의 toCommentItems가 담당.
export const SEED_POOL_MOCK_COMMENTS: BlockCommentListResponse['data'] = {
  items: [
    {
      id: 1,
      blockId: 101,
      blockTitle: '블록 제목1',
      authorName: '이름1',
      content: '내용내용내용내용내용내용내용내용내용',
      createdAt: '2026-08-27',
      isDeletable: false,
    },
    {
      id: 2,
      blockId: 102,
      blockTitle: '블록 제목2',
      authorName: '이름1',
      content: '내용내용내용내용내용내용내용내용내용',
      createdAt: '2026-08-27',
      isDeletable: true,
    },
  ],
  totalCount: 12,
};
