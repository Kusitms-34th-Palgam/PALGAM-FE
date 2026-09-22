import { baseApi } from '@/api/baseApi';
import type {
  CommentListParams,
  CommentListResponse,
  CreateCommentRequest,
  CreateCommentResponse,
  DeleteCommentResponse,
} from '@/types/comments/comments';

export const commentService = {
  getComments: (params: CommentListParams) =>
    baseApi
      .get<CommentListResponse>('/comments', { params })
      .then((res) => res.data.data),

  createComment: (body: CreateCommentRequest) =>
    baseApi
      .post<CreateCommentResponse>('/comments', body)
      .then((res) => res.data.data),

  deleteComment: (commentId: number) =>
    baseApi
      .delete<DeleteCommentResponse>(`/comments/${commentId}`)
      .then((res) => res.data.success),
};
