import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { usePositioningMapPreview } from '@/hooks/mutations/positioningMap/usePositioningMapPreview';
import { MOCK_POSITIONING_MAP_PREVIEW_BLOCKS } from '@/mocks/handlers';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('usePositioningMapPreview', () => {
  it('mutate하면 요청한 blockId의 블록과 placeableCount를 반환한다', async () => {
    const { result } = renderHook(() => usePositioningMapPreview(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ blockIds: [45, 41] }));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.blocks).toEqual([
      MOCK_POSITIONING_MAP_PREVIEW_BLOCKS[0],
      MOCK_POSITIONING_MAP_PREVIEW_BLOCKS[1],
    ]);
    expect(result.current.data?.placeableCount).toBe(2);
  });

  it('일치하는 블록이 없으면 빈 배열과 placeableCount 0을 반환한다', async () => {
    const { result } = renderHook(() => usePositioningMapPreview(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ blockIds: [] }));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.blocks).toEqual([]);
    expect(result.current.data?.placeableCount).toBe(0);
  });

  it('좌표 없는 블록이 섞이면 blocks에는 포함되지만 placeableCount에서는 제외된다', async () => {
    const { result } = renderHook(() => usePositioningMapPreview(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ blockIds: [45, 49] }));

    await waitFor(() => expect(result.current.isSuccess).toBe(true));
    expect(result.current.data?.blocks).toHaveLength(2);
    expect(result.current.data?.blocks[1]).toMatchObject({
      blockId: 49,
      relativeX: null,
      relativeY: null,
      coordinateStatus: 'NOT_COMPARABLE',
    });
    expect(result.current.data?.placeableCount).toBe(1);
  });

  it('서버 에러 시 isError가 된다', async () => {
    server.use(
      http.post('*/positioning-maps/preview', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );
    const { result } = renderHook(() => usePositioningMapPreview(), {
      wrapper: createWrapper(),
    });

    act(() => result.current.mutate({ blockIds: [45] }));

    await waitFor(() => expect(result.current.isError).toBe(true));
  });
});
