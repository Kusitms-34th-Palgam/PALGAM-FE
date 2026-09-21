import { baseApi } from '@/api/baseApi';
import type {
  CreateBlockBookmarkResponse,
  DeleteBlockBookmarkResponse,
} from '@/types/blocks/blockBookmark';

export const blockService = {
  createBookmark: (blockId: number) =>
    baseApi
      .post<CreateBlockBookmarkResponse>(`/blocks/${blockId}/bookmark`)
      .then((res) => res.data.success),

  deleteBookmark: (blockId: number) =>
    baseApi
      .delete<DeleteBlockBookmarkResponse>(`/blocks/${blockId}/bookmark`)
      .then((res) => res.data.success),
};
