import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useCumulativeTrend } from '@/hooks/queries/dashboard/useCumulativeTrend';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useCumulativeTrend', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useCumulativeTrend(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('파라미터 없이 요청 시 성공하면 WEEKLY 목 데이터를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useCumulativeTrend(), {
      wrapper: createWrapper(),
    });

    // trends mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.items).toHaveLength(4);
    expect(result.current.data?.items[0].period).toBe('8월 1째주');
  });

  it("period: 'DAILY' 요청 시 오늘을 포함한 최근 7일치를 반환한다", async () => {
    // shouldAdvanceTime: waitFor의 폴링(setTimeout)·MSW 응답까지 함께 멈추지 않도록 실제 시간 흐름은 유지한 채 Date만 고정
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date('2026-09-16'));

    try {
      const { result } = renderHook(
        () => useCumulativeTrend({ period: 'DAILY' }),
        { wrapper: createWrapper() }
      );

      await waitFor(() => expect(result.current.isSuccess).toBe(true), {
        timeout: 3000,
      });

      expect(result.current.data?.items).toHaveLength(7);
      expect(result.current.data?.items.at(-1)?.period).toBe('9월 16일');
    } finally {
      vi.useRealTimers();
    }
  });

  it('서버 에러 응답 시 isError가 true가 되고 data는 undefined다', async () => {
    server.use(
      http.get('*/dashboard/trends', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );

    const { result } = renderHook(() => useCumulativeTrend(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.data).toBeUndefined();
  });
});
