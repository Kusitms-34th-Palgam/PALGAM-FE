import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { HttpResponse, http } from 'msw';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useLogout } from '@/hooks/mutations/auth/useLogout';
import { router } from '@/lib/router';
import { server } from '@/mocks/server';
import { useAuthStore } from '@/stores/authStore';

vi.mock('@/lib/router', () => ({
  router: { navigate: vi.fn() },
}));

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

describe('useLogout', () => {
  beforeEach(() => {
    useAuthStore.setState(LOGGED_IN_STATE);
    vi.mocked(router.navigate).mockClear();
  });

  it('로그아웃 성공 시 authStore가 초기화되고 router.navigate가 { to: "/login" }로 호출된다', async () => {
    const { result } = renderHook(() => useLogout(), {
      wrapper: createWrapper(),
    });

    result.current.mutate();
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    const state = useAuthStore.getState();
    expect(state.accessToken).toBeNull();
    expect(state.refreshToken).toBeNull();
    expect(state.user).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith({ to: '/login' });
  });

  it('로그아웃 API가 실패해도 authStore가 초기화되고 router.navigate가 { to: "/login" }로 호출된다', async () => {
    server.use(
      http.post('*/auth/logout', () =>
        HttpResponse.json({ success: false }, { status: 500 })
      )
    );
    const { result } = renderHook(() => useLogout(), {
      wrapper: createWrapper(),
    });

    result.current.mutate();
    await waitFor(() => expect(result.current.isError).toBe(true));

    const state = useAuthStore.getState();
    expect(state.accessToken).toBeNull();
    expect(state.refreshToken).toBeNull();
    expect(state.user).toBeNull();
    expect(router.navigate).toHaveBeenCalledWith({ to: '/login' });
  });
});
