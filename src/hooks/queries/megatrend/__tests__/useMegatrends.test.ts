import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useMegatrends } from '@/hooks/queries/megatrend/useMegatrends';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useMegatrends', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useMegatrends(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('성공하면 목 데이터의 메가트렌드 8개를 순서대로 반환한다', async () => {
    const { result } = renderHook(() => useMegatrends(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data).toHaveLength(8);
    expect(result.current.data?.[0]).toEqual({ id: 1, name: '1인 가구' });
    expect(result.current.data?.[7]).toEqual({ id: 8, name: '프리미엄 케어' });
  });

  it('서버가 500을 내려주면 isError가 true가 된다', async () => {
    server.use(
      http.get('*/megatrend', () => new HttpResponse(null, { status: 500 }))
    );
    const { result } = renderHook(() => useMegatrends(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
