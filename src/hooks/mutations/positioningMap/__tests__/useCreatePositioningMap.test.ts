import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useCreatePositioningMap } from '@/hooks/mutations/positioningMap/useCreatePositioningMap';
import { server } from '@/mocks/server';

function createWrapper(
  queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  })
) {
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useCreatePositioningMap', () => {
  it('name을 포함해 mutate하면 해당 name으로 생성된 맵을 반환한다', async () => {
    const { result } = renderHook(() => useCreatePositioningMap(), {
      wrapper: createWrapper(),
    });

    act(() =>
      result.current.mutate({ name: '내 포지셔닝 맵', blockIds: [1, 2] })
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toMatchObject({
      name: '내 포지셔닝 맵',
      blockCount: 2,
    });
  });

  it('name 없이 mutate하면 기본 이름으로 생성된 맵을 반환한다', async () => {
    const { result } = renderHook(() => useCreatePositioningMap(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ blockIds: [1, 2, 3] }));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toMatchObject({
      name: '이름 없는 맵',
      blockCount: 3,
    });
  });

  it("성공 시 'positioningMaps' 쿼리를 무효화해 목록을 재조회한다", async () => {
    const queryClient = new QueryClient({
      defaultOptions: { mutations: { retry: false } },
    });
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');
    const { result } = renderHook(() => useCreatePositioningMap(), {
      wrapper: createWrapper(queryClient),
    });

    act(() => result.current.mutate({ blockIds: [1] }));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(invalidateQueries).toHaveBeenCalledWith({
      queryKey: ['positioningMaps'],
    });
  });

  it('서버 에러 시 isError가 된다', async () => {
    server.use(
      http.post('*/positioning-maps', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );
    const { result } = renderHook(() => useCreatePositioningMap(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ blockIds: [1] }));

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
