import { useDeleteBlockBookmark } from '@/hooks/mutations/block/useDeleteBlockBookmark';
import { useDeferredDelete } from '@/hooks/useDeferredDelete';

// useBookmarks의 쿼리 키(['bookmarks', params])가 partial match로 함께 무효화된다
export const useDeferredDeleteBookmarks = (isOpen: boolean) => {
  const { mutateAsync } = useDeleteBlockBookmark();
  return useDeferredDelete({
    isOpen,
    deleteItem: mutateAsync,
    queryKey: ['bookmarks'],
  });
};
