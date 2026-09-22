import { useQueryClient } from '@tanstack/react-query';
import { useCreateBlockBookmark } from '@/hooks/mutations/block/useCreateBlockBookmark';
import { useDeleteBlockBookmark } from '@/hooks/mutations/block/useDeleteBlockBookmark';

// 상세 패널·최근 본 패널처럼 클릭 즉시 등록·해제하는 곳 전용.
// 등록은 useCreateBlockBookmark 훅 자체가 무효화하지만, 해제(useDeleteBlockBookmark)는
// 북마크 패널의 배치 삭제 흐름(useDeferredDeleteBookmarks)과 공유하는 훅이라 거기서 무효화하면
// 배치 재조회가 건별로 여러 번 나간다 — 그래서 즉시 토글 전용인 여기서만 해제 시 무효화한다.
export const useToggleBlockBookmark = () => {
  const queryClient = useQueryClient();
  const { mutate: createBookmark } = useCreateBlockBookmark();
  const { mutate: deleteBookmark } = useDeleteBlockBookmark();

  return (
    blockId: number,
    isBookmarked: boolean,
    options: { onSuccess: () => void }
  ) => {
    const mutate = isBookmarked ? deleteBookmark : createBookmark;
    mutate(blockId, {
      onSuccess: () => {
        options.onSuccess();
        if (isBookmarked) {
          queryClient.invalidateQueries({ queryKey: ['bookmarks'] });
        }
      },
    });
  };
};
