import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useDeletePositioningMap } from '@/hooks/mutations/positioningMap/useDeletePositioningMap';
import { server } from '@/mocks/server';

function createWrapper(
  queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  })
) {
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useDeletePositioningMap', () => {
  it('mutate하면 success: true를 반환한다', async () => {
    server.use(
      http.delete('*/positioning-maps/:mapId', () =>
        HttpResponse.json({ success: true })
      )
    );
    const { result } = renderHook(() => useDeletePositioningMap(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate(1));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toBe(true);
  });

  it("성공 시 'positioningMaps' 쿼리를 무효화해 목록을 재조회한다", async () => {
    server.use(
      http.delete('*/positioning-maps/:mapId', () =>
        HttpResponse.json({ success: true })
      )
    );
    const queryClient = new QueryClient({
      defaultOptions: { mutations: { retry: false } },
    });
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');
    const { result } = renderHook(() => useDeletePositioningMap(), {
      wrapper: createWrapper(queryClient),
    });

    act(() => result.current.mutate(1));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(invalidateQueries).toHaveBeenCalledWith({
      queryKey: ['positioningMaps'],
    });
  });

  it('존재하지 않는 맵(404)이면 isError가 된다', async () => {
    const { result } = renderHook(() => useDeletePositioningMap(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate(999999));

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
