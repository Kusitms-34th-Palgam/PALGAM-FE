import { useMutation, useQueryClient } from '@tanstack/react-query';
import { commentService } from '@/api/commentService';

export const useCreateComment = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: commentService.createComment,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['comments'] }),
  });
};
