import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/api/dashboardService';
import type { RankingsParams } from '@/types/dashboard/rankings';

export const useRankings = (params: RankingsParams) =>
  useQuery({
    queryKey: ['rankings', params],
    queryFn: () => dashboardService.getRankings(params),
    staleTime: 60 * 60 * 1000,
  });
