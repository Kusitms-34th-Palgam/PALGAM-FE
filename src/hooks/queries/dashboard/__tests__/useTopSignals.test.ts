import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { http, HttpResponse } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useTopSignals } from '@/hooks/queries/dashboard/useTopSignals';
import { server } from '@/mocks/server';

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useTopSignals', () => {
  it('초기 상태에서는 isPending이 true이고 data는 undefined다', () => {
    const { result } = renderHook(() => useTopSignals(), {
      wrapper: createWrapper(),
    });

    expect(result.current.isPending).toBe(true);
    expect(result.current.data).toBeUndefined();
  });

  it('params 생략(기본값) 시 성공하면 목 데이터의 items를 그대로 반환한다', async () => {
    const { result } = renderHook(() => useTopSignals(), {
      wrapper: createWrapper(),
    });

    // top-signals mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.items[0]).toEqual({
      rank: 1,
      id: 101,
      title: '반려동물 털 전용 캡슐 청소기',
      businessDivision: 'KITCHEN_SOLUTION',
      overallScore: 96,
      scoreChange: 2,
    });
  });

  it("businessScope='MY_DIVISION' 지정 시에도 성공하면 목 데이터의 items를 그대로 반환한다", async () => {
    const { result } = renderHook(
      () => useTopSignals({ businessScope: 'MY_DIVISION' }),
      { wrapper: createWrapper() }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.items[1]).toEqual({
      rank: 2,
      id: 102,
      title: '반려동물 털 전용 캡슐 청소기',
      businessDivision: 'KITCHEN_SOLUTION',
      overallScore: 93,
      scoreChange: 2,
    });
  });

  it("businessScope='ALL' 지정 시에도 성공하면 목 데이터의 items를 그대로 반환한다", async () => {
    const { result } = renderHook(
      () => useTopSignals({ businessScope: 'ALL' }),
      {
        wrapper: createWrapper(),
      }
    );

    await waitFor(() => expect(result.current.isSuccess).toBe(true), {
      timeout: 3000,
    });

    expect(result.current.data?.items.length).toBeGreaterThan(0);
  });

  it('서버 에러 응답 시 isError가 true가 되고 data는 undefined다', async () => {
    server.use(
      http.get('*/dashboard/top-signals', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );

    const { result } = renderHook(() => useTopSignals(), {
      wrapper: createWrapper(),
    });

    await waitFor(() => expect(result.current.isError).toBe(true));

    expect(result.current.data).toBeUndefined();
  });
});
