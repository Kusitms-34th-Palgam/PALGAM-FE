import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import type { StateStorage } from 'zustand/middleware';
import type { BusinessDivision } from '@/types/businessDivision';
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
  setTokens: (tokens: Pick<Auth, 'accessToken'>) => void;
  updateBusinessDivision: (businessDivision: BusinessDivision) => void;
  clearAuth: () => void;
};

// autoLogin이면 localStorage(브라우저 재시작에도 유지), 아니면 sessionStorage(새로고침엔 유지, 탭 종료 시 소멸)
const authStorage: StateStorage = {
  // 이 탭이 직접 쓴 sessionStorage가 있으면 그게 이 탭의 진짜 세션 — 다른 탭이 쓴
  // localStorage를 먼저 읽으면 자동 로그인 미체크 탭이 다른 탭의 계정으로 전환된다
  getItem: (name) => sessionStorage.getItem(name) ?? localStorage.getItem(name),
  setItem: (name, value) => {
    const autoLogin = (JSON.parse(value) as { state?: { autoLogin?: boolean } })
      .state?.autoLogin;
    if (autoLogin) {
      sessionStorage.removeItem(name);
      localStorage.setItem(name, value);
    } else {
      localStorage.removeItem(name);
      sessionStorage.setItem(name, value);
    }
  },
  removeItem: (name) => {
    localStorage.removeItem(name);
    sessionStorage.removeItem(name);
  },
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
      setTokens: ({ accessToken }) => set({ accessToken }),
      updateBusinessDivision: (businessDivision) =>
        set((state) =>
          state.user ? { user: { ...state.user, businessDivision } } : state
        ),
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
      storage: createJSONStorage(() => authStorage),
      // rehydrate가 비동기라 라우터 beforeLoad가 먼저 실행되면 accessToken이 아직 null로 보인다 —
      // main.tsx에서 명시적으로 rehydrate를 기다린 후 렌더링하도록 자동 하이드레이션을 끈다
      skipHydration: true,
    }
  )
);
