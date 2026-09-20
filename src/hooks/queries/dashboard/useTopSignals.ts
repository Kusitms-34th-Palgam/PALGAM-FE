import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/api/dashboardService';
import type { TopSignalsParams } from '@/types/dashboard/topSignals';

export const useTopSignals = (params: TopSignalsParams = {}) =>
  useQuery({
    queryKey: ['topSignals', params],
    queryFn: () => dashboardService.getTopSignals(params),
    staleTime: 60 * 60 * 1000,
  });
