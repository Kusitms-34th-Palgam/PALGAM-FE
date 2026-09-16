import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useUpdateDepartment } from '@/hooks/mutations/user/useUpdateDepartment';
import { server } from '@/mocks/server';
import { useAuthStore } from '@/stores/authStore';

const LOGGED_IN_STATE = {
  accessToken: 'existing-access-token',
  refreshToken: 'existing-refresh-token',
  user: {
    id: 1,
    lgUserId: 'palgam@gmail.com',
    name: '박도현',
    businessDivision: 'LIVING_SOLUTION' as const,
  },
  autoLogin: true,
};

function createWrapper() {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
  return ({ children }: { children: ReactNode }) =>
    createElement(QueryClientProvider, { client: queryClient }, children);
}

describe('useUpdateDepartment', () => {
  beforeEach(() => {
    useAuthStore.setState(LOGGED_IN_STATE);
  });

  it('유효한 사업부 라벨로 성공하면 authStore.user.businessDivision이 매핑된 코드로 갱신된다', async () => {
    const { result } = renderHook(() => useUpdateDepartment(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ businessDivision: '키친솔루션사업부' });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(useAuthStore.getState().user?.businessDivision).toBe(
      'KITCHEN_SOLUTION'
    );
  });

  it('응답의 라벨이 매핑표에 없으면 authStore.user.businessDivision이 변경되지 않는다', async () => {
    const { result } = renderHook(() => useUpdateDepartment(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ businessDivision: '존재하지않는사업부' });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(useAuthStore.getState().user?.businessDivision).toBe(
      'LIVING_SOLUTION'
    );
  });

  it('로그인하지 않은 상태(user=null)에서 성공해도 에러 없이 처리되고 user는 null로 유지된다', async () => {
    useAuthStore.setState({ ...LOGGED_IN_STATE, user: null });
    const { result } = renderHook(() => useUpdateDepartment(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ businessDivision: '키친솔루션사업부' });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(useAuthStore.getState().user).toBeNull();
  });

  it('API 요청이 실패하면 authStore.user.businessDivision이 변경되지 않는다', async () => {
    server.use(
      http.patch('*/users/me/department', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );
    const { result } = renderHook(() => useUpdateDepartment(), {
      wrapper: createWrapper(),
    });

    await expect(
      result.current.mutateAsync({ businessDivision: '키친솔루션사업부' })
    ).rejects.toThrow();

    expect(useAuthStore.getState().user?.businessDivision).toBe(
      'LIVING_SOLUTION'
    );
  });
});
