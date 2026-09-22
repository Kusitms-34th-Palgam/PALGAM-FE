import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useBlocks } from '@/hooks/queries/block/useBlocks';
import { MOCK_BLOCK_LIST_ITEMS } from '@/mocks/handlers';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useBlocks', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useBlocks(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('응답의 items와 totalCount를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useBlocks({ size: 100 }), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(result.current.data?.totalCount).toBe(5);
    expect(result.current.data?.items).toEqual(MOCK_BLOCK_LIST_ITEMS);
  });

  it('서버가 500을 내려주면 isError가 true가 된다', async () => {
    server.use(
      http.get('*/blocks', () => new HttpResponse(null, { status: 500 }))
    );
    const { result } = renderHook(() => useBlocks(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
