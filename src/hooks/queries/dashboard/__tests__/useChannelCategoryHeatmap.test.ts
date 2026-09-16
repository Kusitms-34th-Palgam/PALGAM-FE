import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useChannelCategoryHeatmap } from '@/hooks/queries/dashboard/useChannelCategoryHeatmap';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useChannelCategoryHeatmap', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useChannelCategoryHeatmap(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('성공하면 목 데이터의 rows와 columnTotals를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useChannelCategoryHeatmap(), {
      wrapper: createWrapper(),
    });

    // channel-category-heatmap mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.rows).toHaveLength(5);
    expect(result.current.data?.rows.map((row) => row.megaTrend)).toEqual([
      'Care',
      'Pet',
      'Compact',
      'Energy',
      'Wellness',
    ]);
    expect(result.current.data?.rows[0].cells).toHaveLength(6);
    expect(result.current.data?.columnTotals).toHaveLength(6);
  });

  it('서버 에러 응답 시 isError가 true가 되고 data는 undefined다', async () => {
    server.use(
      http.get('*/dashboard/channel-category-heatmap', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );

    const { result } = renderHook(() => useChannelCategoryHeatmap(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.data).toBeUndefined();
  });
});
