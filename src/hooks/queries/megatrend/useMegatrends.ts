import { useQuery } from '@tanstack/react-query';
import { megatrendService } from '@/api/megatrendService';

export const useMegatrends = () =>
  useQuery({
    queryKey: ['megatrends'],
    queryFn: megatrendService.getMegatrends,
    // 거의 안 바뀌는 목록이라 1시간 동안은 재요청하지 않는다
    staleTime: 60 * 60 * 1000,
  });
