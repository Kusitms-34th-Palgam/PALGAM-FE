import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useDashboardSummary } from '@/hooks/queries/dashboard/useDashboardSummary';
import { MOCK_USER } from '@/mocks/handlers';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useDashboardSummary', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useDashboardSummary(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('성공 시 목 데이터의 요약 정보를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useDashboardSummary(), {
      wrapper: createWrapper(),
    });

    // summary mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.userName).toBe(MOCK_USER.name.slice(1));
    expect(result.current.data?.newSeedCountSinceLastVisit).toBe(6);
  });

  it('성공 응답의 scoreDistribution 배열이 목 데이터와 일치한다', async () => {
    const { result } = renderHook(() => useDashboardSummary(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.scoreDistribution).toEqual([
      { level: 1, count: 30 },
      { level: 2, count: 30 },
      { level: 3, count: 30 },
      { level: 4, count: 30 },
      { level: 5, count: 30 },
    ]);
  });

  it('서버 에러 응답 시 isError가 true가 되고 data는 undefined다', async () => {
    server.use(
      http.get('*/dashboard/summary', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );

    const { result } = renderHook(() => useDashboardSummary(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.data).toBeUndefined();
  });
});
