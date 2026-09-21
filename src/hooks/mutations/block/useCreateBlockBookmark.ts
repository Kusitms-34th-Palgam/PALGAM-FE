import { useMutation } from '@tanstack/react-query';
import { blockService } from '@/api/blockService';

export const useCreateBlockBookmark = () =>
  useMutation({ mutationFn: blockService.createBookmark });
