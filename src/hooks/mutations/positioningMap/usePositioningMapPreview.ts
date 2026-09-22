import { useMutation } from '@tanstack/react-query';
import { positioningMapService } from '@/api/positioningMapService';

export const usePositioningMapPreview = () =>
  useMutation({ mutationFn: positioningMapService.previewPositioningMap });
