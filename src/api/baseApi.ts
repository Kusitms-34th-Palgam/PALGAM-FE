import axios from 'axios';
import type { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { useAuthStore } from '@/stores/authStore';

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

type RefreshResponse = {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
  };
};

const API_ORIGIN = new URL(
  import.meta.env.VITE_API_BASE_URL,
  window.location.origin
).origin;

export const baseApi = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

baseApi.interceptors.request.use((config) => {
  const { accessToken } = useAuthStore.getState();
  // 절대 URL로 외부 호스트를 호출하는 요청에까지 우리 서비스 토큰이 붙지 않도록 오리진 일치 확인
  const targetOrigin = new URL(config.url ?? '', config.baseURL ?? API_ORIGIN)
    .origin;
  if (accessToken && targetOrigin === API_ORIGIN) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

baseApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryableConfig;
    const { refreshToken, setTokens, clearAuth } = useAuthStore.getState();

    if (
      error.response?.status !== 401 ||
      originalRequest._retry ||
      !refreshToken
    ) {
      return Promise.reject(error);
    }
    originalRequest._retry = true;

    try {
      // authService를 거치면 baseApi ↔ authService 순환 참조가 생겨 인터셉터 내부에서 직접 axios로 재발급 요청
      const { data } = await axios.post<RefreshResponse>(
        `${baseApi.defaults.baseURL}/auth/refresh`,
        {
          refreshToken,
        }
      );
      setTokens(data.data);
      originalRequest.headers.Authorization = `Bearer ${data.data.accessToken}`;
      return baseApi(originalRequest);
    } catch (refreshError) {
      clearAuth();
      return Promise.reject(refreshError);
    }
  }
);
