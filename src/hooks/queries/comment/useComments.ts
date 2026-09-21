import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { commentService } from '@/api/commentService';
import type { CommentListParams } from '@/types/comments/comments';

export const useComments = (params: CommentListParams = {}) =>
  useQuery({
    queryKey: ['comments', params],
    queryFn: () => commentService.getComments(params),
    // 블록을 바꿀 때 코멘트 개수가 0으로 깜빡이지 않게 이전 결과를 유지한다
    placeholderData: keepPreviousData,
  });
