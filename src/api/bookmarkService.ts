import { baseApi } from '@/api/baseApi';
import type {
  BookmarkListParams,
  BookmarkListResponse,
} from '@/types/bookmarks/bookmarks';

export const bookmarkService = {
  getBookmarks: (params: BookmarkListParams = {}) =>
    baseApi
      .get<BookmarkListResponse>('/bookmarks', { params })
      .then((res) => res.data.data),
};
