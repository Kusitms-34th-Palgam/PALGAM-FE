import { useMutation } from '@tanstack/react-query';
import { positioningMapService } from '@/api/positioningMapService';

export const usePositioningMapPreview = () =>
  useMutation({
    mutationFn: positioningMapService.previewPositioningMap,
    // 선택 변경마다 자동 호출되는 백그라운드 갱신이라 실패해도 전역 alert로 조작을 막지 않는다
    meta: { skipGlobalError: true },
  });
