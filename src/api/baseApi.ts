import axios from 'axios';
import type {
  AxiosError,
  AxiosResponse,
  InternalAxiosRequestConfig,
} from 'axios';
import { useAuthStore } from '@/stores/authStore';

type RetryableConfig = InternalAxiosRequestConfig & { _retry?: boolean };

type RefreshResponse = {
  success: boolean;
  data: {
    accessToken: string;
    refreshToken: string;
  };
};

// baseURL이 상대경로(예: '/api')여도 new URL()의 base 인자로 바로 쓸 수 없어 window.location.origin을 기준으로 먼저 절대 오리진으로 정규화한다
const resolveOrigin = (url: string) =>
  new URL(url, window.location.origin).origin;

const API_ORIGIN = resolveOrigin(import.meta.env.VITE_API_BASE_URL);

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
  const targetOrigin = new URL(
    config.url ?? '',
    resolveOrigin(config.baseURL ?? import.meta.env.VITE_API_BASE_URL)
  ).origin;
  if (accessToken && targetOrigin === API_ORIGIN) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }
  return config;
});

// 401이 동시에 여러 건 발생해도 재발급 요청은 한 번만 나가도록 진행 중인 Promise를 공유한다 (rotation 정책에서 각자 재발급 시 서로의 토큰을 무효화하는 것 방지)
let refreshState: {
  epoch: number;
  promise: Promise<AxiosResponse<RefreshResponse>>;
} | null = null;

// user 참조는 로그인/로그아웃에서만 바뀌므로(재발급인 setTokens는 바뀌지 않음) 세션 전환 신호로 사용 —
// 재발급 대기 중 로그아웃 후 다른 계정으로 재로그인하면 이전 세션의 응답이 새 세션에 덮어써지는 것을 막는다
let sessionEpoch = 0;
useAuthStore.subscribe((state, prevState) => {
  if (state.user !== prevState.user) sessionEpoch += 1;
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

    const requestEpoch = sessionEpoch;
    try {
      // authService를 거치면 baseApi ↔ authService 순환 참조가 생겨 인터셉터 내부에서 직접 axios로 재발급 요청
      if (!refreshState || refreshState.epoch !== requestEpoch) {
        refreshState = {
          epoch: requestEpoch,
          promise: axios
            .post<RefreshResponse>(
              '/auth/refresh',
              { refreshToken },
              {
                baseURL: baseApi.defaults.baseURL,
                timeout: baseApi.defaults.timeout,
              }
            )
            .finally(() => {
              if (refreshState?.epoch === requestEpoch) refreshState = null;
            }),
        };
      }
      const { data } = await refreshState.promise;
      if (sessionEpoch !== requestEpoch) return Promise.reject(error);
      setTokens(data.data);
      originalRequest.headers.Authorization = `Bearer ${data.data.accessToken}`;
      return baseApi(originalRequest);
    } catch (refreshError) {
      if (sessionEpoch === requestEpoch) clearAuth();
      return Promise.reject(refreshError);
    }
  }
);
