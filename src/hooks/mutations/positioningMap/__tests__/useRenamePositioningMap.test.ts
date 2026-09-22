import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useRenamePositioningMap } from '@/hooks/mutations/positioningMap/useRenamePositioningMap';
import { server } from '@/mocks/server';

function createWrapper(
  queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  })
) {
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useRenamePositioningMap', () => {
  it('mutate하면 바뀐 이름을 반환한다', async () => {
    server.use(
      http.patch('*/positioning-maps/:mapId', async ({ request }) => {
        const body = (await request.json()) as { name: string };
        return HttpResponse.json({
          success: true,
          data: { id: 1, name: body.name, updatedAt: '2024-05-01T00:00:00Z' },
        });
      })
    );
    const { result } = renderHook(() => useRenamePositioningMap(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ mapId: 1, name: '바뀐 이름' }));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data).toMatchObject({ id: 1, name: '바뀐 이름' });
  });

  it("성공 시 'positioningMaps' 쿼리를 무효화해 목록을 재조회한다", async () => {
    server.use(
      http.patch('*/positioning-maps/:mapId', () =>
        HttpResponse.json({
          success: true,
          data: { id: 1, name: '이름', updatedAt: '2024-05-01T00:00:00Z' },
        })
      )
    );
    const queryClient = new QueryClient({
      defaultOptions: { mutations: { retry: false } },
    });
    const invalidateQueries = vi.spyOn(queryClient, 'invalidateQueries');
    const { result } = renderHook(() => useRenamePositioningMap(), {
      wrapper: createWrapper(queryClient),
    });

    act(() => result.current.mutate({ mapId: 1, name: '이름' }));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(invalidateQueries).toHaveBeenCalledWith({
      queryKey: ['positioningMaps'],
    });
  });

  it('존재하지 않는 맵(404)이면 isError가 된다', async () => {
    const { result } = renderHook(() => useRenamePositioningMap(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ mapId: 999999, name: '이름' }));

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
