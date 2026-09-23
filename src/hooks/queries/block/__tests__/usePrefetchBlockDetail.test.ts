import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook } from '@testing-library/react';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useBlockDetail } from '@/hooks/queries/block/useBlockDetail';
import { usePrefetchBlockDetail } from '@/hooks/queries/block/usePrefetchBlockDetail';
import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';

function createWrapper(queryClient: QueryClient) {
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('usePrefetchBlockDetail', () => {
  it('호출하면 useBlockDetail과 같은 쿼리 키(["blocks", id])로 캐시를 채운다', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const { result } = renderHook(() => usePrefetchBlockDetail(), {
      wrapper: createWrapper(queryClient),
    });

    // 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await result.current(101);

    expect(queryClient.getQueryData(['blocks', 101])).toMatchObject({
      id: SEED_POOL_MOCK_BLOCK_DETAIL.id,
    });
  }, 3000);

  it('프리패치로 캐시가 채워진 뒤 useBlockDetail을 호출하면 로딩 없이 즉시 데이터를 반환한다', async () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    const wrapper = createWrapper(queryClient);
    const { result: prefetch } = renderHook(() => usePrefetchBlockDetail(), {
      wrapper,
    });
    await prefetch.current(101);

    const { result } = renderHook(() => useBlockDetail(101), { wrapper });

    expect(result.current.isPending).toBe(false);
    expect(result.current.data?.id).toBe(SEED_POOL_MOCK_BLOCK_DETAIL.id);
  }, 3000);
});
