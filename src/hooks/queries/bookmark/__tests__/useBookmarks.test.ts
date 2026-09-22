import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useBookmarks } from '@/hooks/queries/bookmark/useBookmarks';
import { MOCK_BOOKMARK_ITEMS } from '@/mocks/handlers';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useBookmarks', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useBookmarks(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('응답의 items와 totalCount를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useBookmarks(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data?.items).toEqual(MOCK_BOOKMARK_ITEMS);
    expect(result.current.data?.totalCount).toBe(2938);
  });

  it('keyword 파라미터를 넘기면 요청 URL 쿼리에 keyword가 실린다', async () => {
    let requestedKeyword: string | null = null;
    server.use(
      http.get('*/bookmarks', ({ request }) => {
        requestedKeyword = new URL(request.url).searchParams.get('keyword');
        return HttpResponse.json({
          success: true,
          data: { items: MOCK_BOOKMARK_ITEMS, totalCount: 2938 },
        });
      })
    );
    const { result } = renderHook(() => useBookmarks({ keyword: '냉장고' }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(requestedKeyword).toBe('냉장고');
  });

  it('서버가 500을 내려주면 isError가 true가 된다', async () => {
    server.use(
      http.get('*/bookmarks', () => new HttpResponse(null, { status: 500 }))
    );
    const { result } = renderHook(() => useBookmarks(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
