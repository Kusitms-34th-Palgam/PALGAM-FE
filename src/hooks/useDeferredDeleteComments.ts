import { useDeleteComment } from '@/hooks/mutations/comment/useDeleteComment';
import { useDeferredDelete } from '@/hooks/useDeferredDelete';

export const useDeferredDeleteComments = (isOpen: boolean) => {
  const { mutateAsync } = useDeleteComment();
  return useDeferredDelete({
    isOpen,
    deleteItem: mutateAsync,
    queryKey: ['comments'],
  });
};
