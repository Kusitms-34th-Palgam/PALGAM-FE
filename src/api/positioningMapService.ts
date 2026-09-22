import { baseApi } from '@/api/baseApi';
import type {
  PositioningMapCreateRequest,
  PositioningMapCreateResponse,
  PositioningMapListResponse,
  PositioningMapPreviewRequest,
  PositioningMapPreviewResponse,
} from '@/types/positioningMaps/positioningMaps';

export const positioningMapService = {
  previewPositioningMap: (body: PositioningMapPreviewRequest) =>
    baseApi
      .post<PositioningMapPreviewResponse>('/positioning-maps/preview', body)
      .then((res) => res.data.data),

  createPositioningMap: (body: PositioningMapCreateRequest) =>
    baseApi
      .post<PositioningMapCreateResponse>('/positioning-maps', body)
      .then((res) => res.data.data),

  getPositioningMaps: () =>
    baseApi
      .get<PositioningMapListResponse>('/positioning-maps')
      .then((res) => res.data.data),
};
