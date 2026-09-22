import { baseApi } from '@/api/baseApi';
import type {
  DeletePositioningMapResponse,
  PositioningMapCreateRequest,
  PositioningMapCreateResponse,
  PositioningMapDetailResponse,
  PositioningMapListResponse,
  PositioningMapPreviewRequest,
  PositioningMapPreviewResponse,
  PositioningMapRenameResponse,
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

  getPositioningMapDetail: (mapId: number) =>
    baseApi
      .get<PositioningMapDetailResponse>(`/positioning-maps/${mapId}`)
      .then((res) => res.data.data),

  deletePositioningMap: (mapId: number) =>
    baseApi
      .delete<DeletePositioningMapResponse>(`/positioning-maps/${mapId}`)
      .then((res) => res.data.success),

  renamePositioningMap: ({ mapId, name }: { mapId: number; name: string }) =>
    baseApi
      .patch<PositioningMapRenameResponse>(`/positioning-maps/${mapId}`, {
        name,
      })
      .then((res) => res.data.data),
};
