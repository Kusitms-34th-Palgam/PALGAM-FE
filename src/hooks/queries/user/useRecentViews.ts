import { useQuery } from '@tanstack/react-query';
import { userService } from '@/api/userService';

export const useRecentViews = () =>
  useQuery({
    queryKey: ['recentViews'],
    queryFn: userService.getRecentViews,
  });
