import { useEffect } from 'react';
import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query';
import { blockService } from '@/api/blockService';

// usePrefetchBlockDetail(호버 프리패치)과 같은 쿼리를 공유한다 — 캐시가 같은 키로 맞아떨어져야
// 프리패치한 데이터를 그대로 재사용한다. 세션 중 값이 바뀌지 않는 데이터라 staleTime을 넉넉히 둔다.
export const blockDetailQueryOptions = (blockId: number) =>
  queryOptions({
    queryKey: ['blocks', blockId],
    queryFn: () => blockService.getBlockDetail(blockId),
    staleTime: 60 * 60 * 1000,
  });

export const useBlockDetail = (blockId: number | null) => {
  const queryClient = useQueryClient();
  const query = useQuery({
    ...blockDetailQueryOptions(blockId as number),
    enabled: blockId != null,
  });

  // 상세 조회가 성공하면 백엔드가 "최근 본"에 기록하므로, 새로고침 없이도 목록에 바로 반영되게 무효화한다
  useEffect(() => {
    if (query.data)
      queryClient.invalidateQueries({ queryKey: ['recentViews'] });
  }, [query.data, queryClient]);

  return query;
};
