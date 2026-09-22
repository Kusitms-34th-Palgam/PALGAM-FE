import { useQuery } from '@tanstack/react-query';
import { bookmarkService } from '@/api/bookmarkService';
import type { BookmarkListParams } from '@/types/bookmarks/bookmarks';

export const useBookmarks = (params: BookmarkListParams = {}) =>
  useQuery({
    queryKey: ['bookmarks', params],
    queryFn: () => bookmarkService.getBookmarks(params),
  });
