import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useBlockDetail } from '@/hooks/queries/block/useBlockDetail';
import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useBlockDetail', () => {
  it('blockId가 null이면 쿼리가 비활성화되어 요청이 일어나지 않는다', () => {
    const { result } = renderHook(() => useBlockDetail(null), {
      wrapper: createWrapper(),
    });

    expect(result.current.fetchStatus).toBe('idle');
    expect(result.current.isPending).toBe(true);
  });

  it('blockId가 주어진 초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useBlockDetail(101), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('성공 시 목 데이터의 블록 상세를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useBlockDetail(101), {
      wrapper: createWrapper(),
    });

    // 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.id).toBe(SEED_POOL_MOCK_BLOCK_DETAIL.id);
    expect(result.current.data?.name).toBe(SEED_POOL_MOCK_BLOCK_DETAIL.name);
  });

  it('서버가 500을 내려주면 isError가 true가 된다', async () => {
    server.use(
      http.get(
        '*/blocks/:blockId',
        () => new HttpResponse(null, { status: 500 })
      )
    );

    const { result } = renderHook(() => useBlockDetail(101), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });

  it('상세 조회가 성공하면 "최근 본" 쿼리를 무효화한다', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');
    const wrapper = ({ children }: { children: ReactNode }) =>
      createElement(QueryClientProvider, { client: queryClient }, children);

    const { result } = renderHook(() => useBlockDetail(101), { wrapper });

    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(invalidateQueries).toHaveBeenCalledWith({
      queryKey: ['recentViews'],
    });
  });
});
