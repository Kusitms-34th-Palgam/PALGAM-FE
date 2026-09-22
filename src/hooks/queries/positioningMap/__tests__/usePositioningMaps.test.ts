import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { usePositioningMaps } from '@/hooks/queries/positioningMap/usePositioningMaps';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('usePositioningMaps', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => usePositioningMaps(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('저장된 맵이 없으면 빈 배열을 반환한다', async () => {
    const { result } = renderHook(() => usePositioningMaps(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.maps).toEqual([]);
  });

  it('응답의 maps를 그대로 반환한다', async () => {
    server.use(
      http.get('*/positioning-maps', () =>
        HttpResponse.json({
          success: true,
          data: {
            maps: [
              {
                id: 1,
                name: '내 포지셔닝 맵',
                blockCount: 2,
                createdAt: '2024-05-01T00:00:00Z',
                updatedAt: '2024-05-01T00:00:00Z',
              },
            ],
          },
        })
      )
    );
    const { result } = renderHook(() => usePositioningMaps(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.maps).toEqual([
      {
        id: 1,
        name: '내 포지셔닝 맵',
        blockCount: 2,
        createdAt: '2024-05-01T00:00:00Z',
        updatedAt: '2024-05-01T00:00:00Z',
      },
    ]);
  });

  it('서버가 500을 내려주면 isError가 true가 된다', async () => {
    server.use(
      http.get(
        '*/positioning-maps',
        () => new HttpResponse(null, { status: 500 })
      )
    );
    const { result } = renderHook(() => usePositioningMaps(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
