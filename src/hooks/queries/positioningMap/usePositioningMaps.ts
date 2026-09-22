import { useQuery } from '@tanstack/react-query';
import { positioningMapService } from '@/api/positioningMapService';

export const usePositioningMaps = () =>
  useQuery({
    queryKey: ['positioningMaps'],
    queryFn: positioningMapService.getPositioningMaps,
  });
