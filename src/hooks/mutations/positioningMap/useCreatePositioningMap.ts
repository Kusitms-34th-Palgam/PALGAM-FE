import { useMutation } from '@tanstack/react-query';
import { positioningMapService } from '@/api/positioningMapService';

export const useCreatePositioningMap = () =>
  useMutation({ mutationFn: positioningMapService.createPositioningMap });
