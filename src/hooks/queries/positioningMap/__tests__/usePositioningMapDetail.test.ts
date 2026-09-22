import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { usePositioningMapDetail } from '@/hooks/queries/positioningMap/usePositioningMapDetail';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('usePositioningMapDetail', () => {
  it('mapId가 undefined면 요청하지 않고 isPending 상태로 멈춘다', () => {
    const { result } = renderHook(() => usePositioningMapDetail(undefined), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.fetchStatus).toBe('idle');
  });

  it('mapId를 넘기면 해당 맵의 상세를 반환한다', async () => {
    server.use(
      http.get('*/positioning-maps/:mapId', ({ params }) =>
        HttpResponse.json({
          success: true,
          data: {
            id: Number(params.mapId),
            name: '내 포지셔닝 맵',
            blocks: [
              {
                blockId: 45,
                title: 'Breville Oracle 커피 자동화',
                keywords: ['coffee'],
                businessDivision: 'KITCHEN_SOLUTION',
                overallScore: 54.76,
                relativeX: 0.62,
                relativeY: 0.81,
                displayOrder: 1,
              },
            ],
            formulaVersion: '3c-v1',
            createdAt: '2024-05-01T00:00:00Z',
            updatedAt: '2024-05-01T00:00:00Z',
          },
        })
      )
    );
    const { result } = renderHook(() => usePositioningMapDetail(1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.id).toBe(1);
    expect(result.current.data?.blocks).toHaveLength(1);
  });

  it('서버가 500을 내려주면 isError가 true가 된다', async () => {
    server.use(
      http.get(
        '*/positioning-maps/:mapId',
        () => new HttpResponse(null, { status: 500 })
      )
    );
    const { result } = renderHook(() => usePositioningMapDetail(1), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
