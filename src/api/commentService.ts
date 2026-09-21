import { baseApi } from '@/api/baseApi';
import type {
  CommentListParams,
  CommentListResponse,
} from '@/types/comments/comments';

export const commentService = {
  getComments: (params: CommentListParams) =>
    baseApi
      .get<CommentListResponse>('/comments', { params })
      .then((res) => res.data.data),
};
