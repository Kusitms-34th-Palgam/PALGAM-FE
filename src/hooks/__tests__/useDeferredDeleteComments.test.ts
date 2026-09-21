import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useComments } from '@/hooks/queries/comment/useComments';
import { useDeferredDeleteComments } from '@/hooks/useDeferredDeleteComments';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

// GET·DELETE 요청을 기록하고, failIds에 든 코멘트 id의 DELETE는 500으로 응답한다
function recordRequests(failIds: number[] = []) {
  const requests = { gets: 0, deletes: [] as number[] };
  server.use(
    http.get('*/comments', () => {
      requests.gets += 1;
      return HttpResponse.json({
        success: true,
        data: { items: [], totalCount: 0 },
      });
    }),
    http.delete('*/comments/:commentId', ({ params }) => {
      const commentId = Number(params.commentId);
      requests.deletes.push(commentId);
      return failIds.includes(commentId)
        ? HttpResponse.json({ success: false }, { status: 500 })
        : HttpResponse.json({ success: true });
    })
  );
  return requests;
}

// 재조회 횟수를 셀 수 있게 활성 쿼리(useComments)를 함께 마운트한다
async function renderDeferred(isOpen: boolean) {
  const rendered = renderHook(
    ({ isOpen }: { isOpen: boolean }) => ({
      comments: useComments(),
      deferred: useDeferredDeleteComments(isOpen),
    }),
    { wrapper: createWrapper(), initialProps: { isOpen } }
  );
  await waitFor(() =>
    expect(rendered.result.current.comments.isSuccess).toBe(true)
  );
  return rendered;
}

function markDeleted(
  result: Awaited<ReturnType<typeof renderDeferred>>['result'],
  ...ids: number[]
) {
  act(() => ids.forEach((id) => result.current.deferred.markDeleted(id)));
}

describe('useDeferredDeleteComments', () => {
  it('markDeleted로 담은 id는 열려 있는 동안 pendingIds에만 쌓이고 DELETE 요청은 나가지 않는다', async () => {
    const requests = recordRequests();
    const { result } = await renderDeferred(true);

    markDeleted(result, 1, 2);

    expect(result.current.deferred.pendingIds).toEqual(new Set([1, 2]));
    expect(requests.deletes).toEqual([]);
  });

  it('닫히면 모아 둔 id를 각각 1회씩 DELETE로 보낸다', async () => {
    const requests = recordRequests();
    const { result, rerender } = await renderDeferred(true);
    markDeleted(result, 1, 2);

    rerender({ isOpen: false });

    await waitFor(() => expect(requests.deletes.sort()).toEqual([1, 2]));
  });

  it('여러 건을 삭제해도 목록 재조회는 전부 끝난 뒤 1회만 나가고 pendingIds가 비워진다', async () => {
    const requests = recordRequests();
    const { result, rerender } = await renderDeferred(true);
    markDeleted(result, 1, 2, 3);

    rerender({ isOpen: false });

    await waitFor(() =>
      expect(result.current.deferred.pendingIds.size).toBe(0)
    );
    expect(requests.deletes.sort()).toEqual([1, 2, 3]);
    // 최초 조회 1회 + 삭제 후 재조회 1회
    expect(requests.gets).toBe(2);
  });

  it('대기 중인 삭제가 없으면 닫아도 요청이 나가지 않는다', async () => {
    const requests = recordRequests();
    const { rerender } = await renderDeferred(true);

    rerender({ isOpen: false });
    await act(async () => {});

    expect(requests.deletes).toEqual([]);
    expect(requests.gets).toBe(1);
  });

  it('일부만 실패하면 재조회는 1회 나가고 실패한 id도 pendingIds에서 풀린다', async () => {
    const requests = recordRequests([2]);
    const { result, rerender } = await renderDeferred(true);
    markDeleted(result, 1, 2);

    rerender({ isOpen: false });

    await waitFor(() =>
      expect(result.current.deferred.pendingIds.size).toBe(0)
    );
    expect(requests.deletes.sort()).toEqual([1, 2]);
    expect(requests.gets).toBe(2);
  });

  it('전부 실패하면 재조회 없이 pendingIds만 비워진다', async () => {
    const requests = recordRequests([1, 2]);
    const { result, rerender } = await renderDeferred(true);
    markDeleted(result, 1, 2);

    rerender({ isOpen: false });

    await waitFor(() =>
      expect(result.current.deferred.pendingIds.size).toBe(0)
    );
    expect(requests.gets).toBe(1);
  });

  it('언마운트되면 대기 중인 삭제를 보낸다', async () => {
    const requests = recordRequests();
    const { result, unmount } = await renderDeferred(true);
    markDeleted(result, 1);

    unmount();

    await waitFor(() => expect(requests.deletes).toEqual([1]));
  });

  it('닫힌 직후 언마운트돼도 이미 전송 중인 id는 한 번만 보낸다', async () => {
    const requests = recordRequests();
    const { result, rerender, unmount } = await renderDeferred(true);
    markDeleted(result, 1);

    rerender({ isOpen: false });
    unmount();

    await waitFor(() => expect(requests.deletes).toEqual([1]));
    // 뒤늦은 중복 요청이 없는지 잠깐 더 기다려 확인한다
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(requests.deletes).toEqual([1]);
  });
});
