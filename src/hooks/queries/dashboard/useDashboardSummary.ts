import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/api/dashboardService';

export const useDashboardSummary = () =>
  useQuery({
    queryKey: ['dashboardSummary'],
    queryFn: dashboardService.getSummary,
    staleTime: 60 * 60 * 1000,
  });
