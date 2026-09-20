import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/api/dashboardService';
import type { CumulativeTrendParams } from '@/types/dashboard/cumulativeTrend';

export const useCumulativeTrend = (params: CumulativeTrendParams = {}) =>
  useQuery({
    queryKey: ['cumulativeTrend', params],
    queryFn: () => dashboardService.getCumulativeTrend(params),
    staleTime: 60 * 60 * 1000,
  });
