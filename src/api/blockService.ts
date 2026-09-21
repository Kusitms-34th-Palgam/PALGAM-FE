import { baseApi } from '@/api/baseApi';
import type { CreateBlockBookmarkResponse } from '@/types/blocks/blockBookmark';

export const blockService = {
  createBookmark: (blockId: number) =>
    baseApi
      .post<CreateBlockBookmarkResponse>(`/blocks/${blockId}/bookmark`)
      .then((res) => res.data.success),
};
