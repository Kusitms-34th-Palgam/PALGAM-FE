import { baseApi } from '@/api/baseApi';
import { useAuthStore } from '@/stores/authStore';
import type { User } from '@/types/user';

type LoginParams = {
  lgUserId: string;
  password: string;
  autoLogin?: boolean;
};

type LoginResponse = {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
    user: User;
  };
};

type LogoutResponse = {
  success: boolean;
};

export const authService = {
  postLogin: (params: LoginParams) =>
    baseApi
      .post<LoginResponse>('/auth/login', params)
      .then((res) => res.data.data),

  postLogout: async () => {
    try {
      const res = await baseApi.post<LogoutResponse>('/auth/logout');
      return res.data.success;
    } finally {
      // 로그아웃 요청 실패(5xx·네트워크 오류)로도 클라이언트에 토큰이 남지 않도록 항상 정리
      useAuthStore.getState().clearAuth();
    }
  },
};
