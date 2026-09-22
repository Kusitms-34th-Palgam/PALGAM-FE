import { baseApi } from '@/api/baseApi';
import type {
  CreateBlockBookmarkResponse,
  DeleteBlockBookmarkResponse,
} from '@/types/blocks/blockBookmark';
import type { BlockDetailResponse } from '@/types/blocks/blockDetail';
import type { BlockListParams, BlockListResponse } from '@/types/blocks/blocks';

export const blockService = {
  getBlocks: (params: BlockListParams) =>
    baseApi
      .get<BlockListResponse>('/blocks', { params })
      .then((res) => res.data.data),

  getBlockDetail: (blockId: number) =>
    baseApi
      .get<BlockDetailResponse>(`/blocks/${blockId}`)
      .then((res) => res.data.data),

  createBookmark: (blockId: number) =>
    baseApi
      .post<CreateBlockBookmarkResponse>(`/blocks/${blockId}/bookmark`)
      .then((res) => res.data.success),

  deleteBookmark: (blockId: number) =>
    baseApi
      .delete<DeleteBlockBookmarkResponse>(`/blocks/${blockId}/bookmark`)
      .then((res) => res.data.success),
};
