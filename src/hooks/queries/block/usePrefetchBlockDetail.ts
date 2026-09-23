import { useQueryClient } from '@tanstack/react-query';
import { blockDetailQueryOptions } from './useBlockDetail';

// 트렌드맵 블록에 마우스를 올린 시점에 상세를 미리 캐시에 채워, 클릭 시 로딩 없이 바로 보이게 한다
export const usePrefetchBlockDetail = () => {
  const queryClient = useQueryClient();
  return (blockId: number) =>
    queryClient.prefetchQuery(blockDetailQueryOptions(blockId));
};
