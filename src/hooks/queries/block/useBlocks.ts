import { useQuery } from '@tanstack/react-query';
import { blockService } from '@/api/blockService';
import type { BlockListParams } from '@/types/blocks/blocks';

export const useBlocks = (params: BlockListParams = {}) =>
  useQuery({
    queryKey: ['blocks', params],
    queryFn: () => blockService.getBlocks(params),
  });
