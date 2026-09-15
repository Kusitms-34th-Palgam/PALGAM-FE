import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { User } from '@/types/user';

type Auth = {
  accessToken: string;
  refreshToken: string;
  user: User;
  autoLogin: boolean;
};

type AuthState = {
  accessToken: string | null;
  refreshToken: string | null;
  user: User | null;
  autoLogin: boolean;
  setAuth: (auth: Auth) => void;
  setTokens: (tokens: Pick<Auth, 'accessToken' | 'refreshToken'>) => void;
  clearAuth: () => void;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      refreshToken: null,
      user: null,
      autoLogin: false,
      setAuth: ({ accessToken, refreshToken, user, autoLogin }) =>
        set({ accessToken, refreshToken, user, autoLogin }),
      setTokens: ({ accessToken, refreshToken }) =>
        set({ accessToken, refreshToken }),
      clearAuth: () =>
        set({
          accessToken: null,
          refreshToken: null,
          user: null,
          autoLogin: false,
        }),
    }),
    {
      name: 'auth-storage',
      // autoLogin이 아니면 아무것도 저장소에 남기지 않고 메모리에만 둔다(탭 종료 시 소멸)
      partialize: (state) =>
        state.autoLogin
          ? {
              accessToken: state.accessToken,
              refreshToken: state.refreshToken,
              user: state.user,
              autoLogin: state.autoLogin,
            }
          : {
              accessToken: null,
              refreshToken: null,
              user: null,
              autoLogin: false,
            },
    }
  )
);
