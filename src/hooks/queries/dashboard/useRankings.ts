import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/api/dashboardService';

export const useRankings = () =>
  useQuery({
    queryKey: ['rankings'],
    queryFn: dashboardService.getRankings,
    staleTime: 60 * 60 * 1000,
  });
