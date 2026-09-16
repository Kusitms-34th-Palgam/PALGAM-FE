import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '@/api/dashboardService';

export const useChannelCategoryHeatmap = () =>
  useQuery({
    queryKey: ['channelCategoryHeatmap'],
    queryFn: dashboardService.getChannelCategoryHeatmap,
  });
