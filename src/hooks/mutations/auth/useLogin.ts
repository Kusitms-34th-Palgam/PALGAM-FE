import { useMutation } from '@tanstack/react-query';
import { authService } from '@/api/authService';
import { router } from '@/lib/router';
import { useAuthStore } from '@/stores/authStore';

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: authService.postLogin,
    // 로그인 실패(401)는 전역 세션 만료 문구가 아닌 LoginForm의 자체 문구로 안내
    meta: { skipGlobalError: true },
    onSuccess: ({ accessToken, refreshToken, user }, variables) => {
      setAuth({
        accessToken,
        refreshToken,
        user,
        autoLogin: variables.autoLogin ?? false,
      });
      router.navigate({ to: '/' });
    },
  });
};
