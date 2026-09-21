import { baseApi } from '@/api/baseApi';
import type { BlockListParams, BlockListResponse } from '@/types/blocks/blocks';

export const blockService = {
  getBlocks: (params: BlockListParams) =>
    baseApi
      .get<BlockListResponse>('/blocks', { params })
      .then((res) => res.data.data),
};
