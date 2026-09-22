import { useQuery } from '@tanstack/react-query';
import { blockService } from '@/api/blockService';

export const useBlockDetail = (blockId: number | null) =>
  useQuery({
    queryKey: ['blocks', blockId],
    queryFn: () => blockService.getBlockDetail(blockId as number),
    enabled: blockId != null,
  });
