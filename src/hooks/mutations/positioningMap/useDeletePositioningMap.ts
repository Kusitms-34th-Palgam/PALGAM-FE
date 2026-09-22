import { useMutation, useQueryClient } from '@tanstack/react-query';
import { positioningMapService } from '@/api/positioningMapService';

export const useDeletePositioningMap = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: positioningMapService.deletePositioningMap,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['positioningMaps'] }),
  });
};
