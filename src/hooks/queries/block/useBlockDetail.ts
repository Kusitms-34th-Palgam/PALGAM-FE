import { useEffect } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { blockService } from '@/api/blockService';

export const useBlockDetail = (blockId: number | null) => {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: ['blocks', blockId],
    queryFn: () => blockService.getBlockDetail(blockId as number),
    enabled: blockId != null,
  });

  // 상세 조회가 성공하면 백엔드가 "최근 본"에 기록하므로, 새로고침 없이도 목록에 바로 반영되게 무효화한다
  useEffect(() => {
    if (query.data)
      queryClient.invalidateQueries({ queryKey: ['recentViews'] });
  }, [query.data, queryClient]);

  return query;
};
