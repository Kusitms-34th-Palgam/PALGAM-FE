import { useMutation, useQueryClient } from '@tanstack/react-query';
import { positioningMapService } from '@/api/positioningMapService';

export const useRenamePositioningMap = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: positioningMapService.renamePositioningMap,
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ['positioningMaps'] }),
  });
};
