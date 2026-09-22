import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useDeleteBlockBookmark } from '@/hooks/mutations/block/useDeleteBlockBookmark';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useDeleteBlockBookmark', () => {
  it('mutate하면 DELETE /blocks/{blockId}/bookmark로 해당 id가 나가고 성공 시 true를 반환한다', async () => {
    const requestedBlockIds: string[] = [];
    server.use(
      http.delete('*/blocks/:blockId/bookmark', ({ params }) => {
        requestedBlockIds.push(String(params.blockId));
        return HttpResponse.json({ success: true });
      })
    );
    const { result } = renderHook(() => useDeleteBlockBookmark(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate(45));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(requestedBlockIds).toEqual(['45']);
    expect(result.current.data).toBe(true);
  });

  it('서버 에러 시 isError가 된다', async () => {
    server.use(
      http.delete('*/blocks/:blockId/bookmark', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );
    const { result } = renderHook(() => useDeleteBlockBookmark(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate(45));

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
