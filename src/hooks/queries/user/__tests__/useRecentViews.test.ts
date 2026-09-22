import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useRecentViews } from '@/hooks/queries/user/useRecentViews';
import { MOCK_RECENT_VIEW_ITEMS } from '@/mocks/handlers';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useRecentViews', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useRecentViews(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('성공하면 목 데이터의 최근 본 목록을 순서대로 반환한다', async () => {
    const { result } = renderHook(() => useRecentViews(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual(MOCK_RECENT_VIEW_ITEMS);
  });

  it('서버가 빈 배열을 반환하면 data는 빈 배열이다', async () => {
    server.use(
      http.get('*/users/me/recent-signals', () =>
        HttpResponse.json({ success: true, data: [] })
      )
    );
    const { result } = renderHook(() => useRecentViews(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toEqual([]);
  });

  it('서버가 500을 내려주면 isError가 true가 된다', async () => {
    server.use(
      http.get(
        '*/users/me/recent-signals',
        () => new HttpResponse(null, { status: 500 })
      )
    );
    const { result } = renderHook(() => useRecentViews(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
