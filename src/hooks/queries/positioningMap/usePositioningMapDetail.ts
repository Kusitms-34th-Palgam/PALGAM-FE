import { useQuery } from '@tanstack/react-query';
import { positioningMapService } from '@/api/positioningMapService';

export const usePositioningMapDetail = (mapId: number | undefined) =>
  useQuery({
    queryKey: ['positioningMapDetail', mapId],
    queryFn: () => positioningMapService.getPositioningMapDetail(mapId!),
    enabled: mapId != null,
  });
