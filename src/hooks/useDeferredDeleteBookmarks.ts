import { useDeleteBlockBookmark } from '@/hooks/mutations/block/useDeleteBlockBookmark';
import { useDeferredDelete } from '@/hooks/useDeferredDelete';

// ponytail: 북마크 목록 조회 훅이 생기면 그 쿼리 키를 ['bookmarks']로 맞춘다 — 지금은 재조회 대상이 없어 무효화만 나간다
export const useDeferredDeleteBookmarks = (isOpen: boolean) => {
  const { mutateAsync } = useDeleteBlockBookmark();
  return useDeferredDelete({
    isOpen,
    deleteItem: mutateAsync,
    queryKey: ['bookmarks'],
  });
};
