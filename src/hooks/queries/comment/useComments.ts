import { useQuery } from '@tanstack/react-query';
import { commentService } from '@/api/commentService';
import type { CommentListParams } from '@/types/comments/comments';

export const useComments = (params: CommentListParams = {}) =>
  useQuery({
    queryKey: ['comments', params],
    queryFn: () => commentService.getComments(params),
  });
