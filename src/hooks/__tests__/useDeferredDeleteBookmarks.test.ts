import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useBookmarks } from '@/hooks/queries/bookmark/useBookmarks';
import { useDeferredDeleteBookmarks } from '@/hooks/useDeferredDeleteBookmarks';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

// GET·DELETE 요청을 기록한다
function recordRequests() {
  const requests = { gets: 0, deletes: [] as number[] };
  server.use(
    http.get('*/bookmarks', () => {
      requests.gets += 1;
      return HttpResponse.json({
        success: true,
        data: { items: [], totalCount: 0 },
      });
    }),
    http.delete('*/blocks/:blockId/bookmark', ({ params }) => {
      requests.deletes.push(Number(params.blockId));
      return HttpResponse.json({ success: true });
    })
  );
  return requests;
}

// 재조회 횟수를 셀 수 있게 활성 쿼리(useBookmarks)를 함께 마운트한다
async function renderDeferred(isOpen: boolean) {
  const rendered = renderHook(
    ({ isOpen }: { isOpen: boolean }) => ({
      bookmarks: useBookmarks(),
      deferred: useDeferredDeleteBookmarks(isOpen),
    }),
    { wrapper: createWrapper(), initialProps: { isOpen } }
  );
  await waitFor(() =>
    expect(rendered.result.current.bookmarks.isSuccess).toBe(true)
  );
  return rendered;
}

function markDeleted(
  result: Awaited<ReturnType<typeof renderDeferred>>['result'],
  ...ids: number[]
) {
  act(() => ids.forEach((id) => result.current.deferred.markDeleted(id)));
}

describe('useDeferredDeleteBookmarks', () => {
  it('markDeleted 후 닫히면 DELETE /blocks/{blockId}/bookmark가 나간다', async () => {
    const requests = recordRequests();
    const { result, rerender } = await renderDeferred(true);
    markDeleted(result, 1);

    rerender({ isOpen: false });

    await waitFor(() => expect(requests.deletes).toEqual([1]));
  });

  it('삭제 성공 후 useBookmarks를 재조회한다', async () => {
    const requests = recordRequests();
    const { result, rerender } = await renderDeferred(true);
    markDeleted(result, 1);

    rerender({ isOpen: false });

    await waitFor(() =>
      expect(result.current.deferred.pendingIds.size).toBe(0)
    );
    // 최초 조회 1회 + 삭제 후 재조회 1회
    expect(requests.gets).toBe(2);
  });

  it('unmarkDeleted로 취소하면 DELETE 요청이 나가지 않는다', async () => {
    const requests = recordRequests();
    const { result, rerender } = await renderDeferred(true);
    markDeleted(result, 1);

    act(() => result.current.deferred.unmarkDeleted(1));
    rerender({ isOpen: false });
    await act(async () => {});

    expect(requests.deletes).toEqual([]);
  });
});
