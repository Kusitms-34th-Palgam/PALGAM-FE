import { useMutation } from '@tanstack/react-query';
import { blockService } from '@/api/blockService';

export const useDeleteBlockBookmark = () =>
  useMutation({ mutationFn: blockService.deleteBookmark });
