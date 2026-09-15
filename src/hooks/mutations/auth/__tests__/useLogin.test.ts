import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { renderHook, waitFor } from '@testing-library/react';
import { createElement } from 'react';
import type { ReactNode } from 'react';
import { useLogin } from '@/hooks/mutations/auth/useLogin';
import { router } from '@/lib/router';
import { useAuthStore } from '@/stores/authStore';

vi.mock('@/lib/router', () => ({
  router: { navigate: vi.fn() },
}));

const VALID_CREDENTIALS = {
  lgUserId: 'palgam@gmail.com',
  password: 'palgam1234!',
};
const MOCK_USER = {
  id: 1,
  lgUserId: 'palgam@gmail.com',
  name: '박도현',
  businessDivision: 'LIVING_SOLUTION',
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

describe('useLogin', () => {
  beforeEach(() => {
    useAuthStore.setState({
      accessToken: null,
      refreshToken: null,
      user: null,
      autoLogin: false,
    });
    vi.mocked(router.navigate).mockClear();
  });

  it('로그인 성공 시 authStore에 accessToken/refreshToken/user가 세팅되고 autoLogin이 true로 저장된다', async () => {
    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ ...VALID_CREDENTIALS, autoLogin: true });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    const state = useAuthStore.getState();
    expect(state.accessToken).toBe('mock-access-token');
    expect(state.refreshToken).toBe('mock-refresh-token');
    expect(state.user).toEqual(MOCK_USER);
    expect(state.autoLogin).toBe(true);
  });

  it('autoLogin을 넘기지 않으면 authStore.autoLogin이 기본값 false로 세팅된다', async () => {
    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ ...VALID_CREDENTIALS });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(useAuthStore.getState().autoLogin).toBe(false);
  });

  it('로그인 성공 시 router.navigate가 { to: "/" }로 호출된다', async () => {
    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    result.current.mutate({ ...VALID_CREDENTIALS });
    await waitFor(() => expect(result.current.isSuccess).toBe(true));

    expect(router.navigate).toHaveBeenCalledWith({ to: '/' });
  });

  it('잘못된 lgUserId/password로 로그인 실패하면 authStore가 세팅되지 않고 router.navigate도 호출되지 않는다', async () => {
    const { result } = renderHook(() => useLogin(), {
      wrapper: createWrapper(),
    });

    await expect(
      result.current.mutateAsync({
        lgUserId: 'wrong.user',
        password: 'wrong-password',
      })
    ).rejects.toThrow();

    const state = useAuthStore.getState();
    expect(state.accessToken).toBeNull();
    expect(state.user).toBeNull();
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
