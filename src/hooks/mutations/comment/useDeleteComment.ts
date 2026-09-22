import { useMutation } from '@tanstack/react-query';
import { commentService } from '@/api/commentService';

export const useDeleteComment = () =>
  useMutation({ mutationFn: commentService.deleteComment });
