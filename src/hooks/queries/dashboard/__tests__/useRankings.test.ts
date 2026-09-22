import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useRankings } from '@/hooks/queries/dashboard/useRankings';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useRankings', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useRankings(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('요청 성공 시 목 데이터의 items를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useRankings(), {
      wrapper: createWrapper(),
    });

    // rankings mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.items[0]).toEqual({
      rank: 1,
      name: '반려동물',
      count: 88,
    });
  });

  it('query parameter 없이 요청한다', async () => {
    let requestedSearch: string | null = null;
    server.use(
      http.get('*/dashboard/rankings', ({ request }) => {
        requestedSearch = new URL(request.url).search;
        return HttpResponse.json({ success: true, data: { items: [] } });
      })
    );

    const { result } = renderHook(() => useRankings(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(requestedSearch).toBe('');
  });

  it('서버 에러 응답 시 isError가 true가 되고 data는 undefined다', async () => {
    server.use(
      http.get('*/dashboard/rankings', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );

    const { result } = renderHook(() => useRankings(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.data).toBeUndefined();
  });
});
