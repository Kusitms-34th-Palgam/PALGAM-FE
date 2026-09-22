import { baseApi } from '@/api/baseApi';
import type {
  PositioningMapPreviewRequest,
  PositioningMapPreviewResponse,
} from '@/types/positioningMaps/positioningMaps';

export const positioningMapService = {
  previewPositioningMap: (body: PositioningMapPreviewRequest) =>
    baseApi
      .post<PositioningMapPreviewResponse>('/positioning-maps/preview', body)
      .then((res) => res.data.data),
};
