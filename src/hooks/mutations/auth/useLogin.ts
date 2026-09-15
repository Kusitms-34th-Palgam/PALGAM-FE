import { useMutation } from '@tanstack/react-query';
import { authService } from '@/api/authService';
import { router } from '@/lib/router';
import { useAuthStore } from '@/stores/authStore';

export const useLogin = () => {
  const setAuth = useAuthStore((state) => state.setAuth);

  return useMutation({
    mutationFn: authService.postLogin,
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
