import { useMutation, useQueryClient } from '@tanstack/react-query';
import { blockService } from '@/api/blockService';

export const useCreateBlockBookmark = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: blockService.createBookmark,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['bookmarks'] }),
  });
};
