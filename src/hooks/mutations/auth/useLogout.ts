import { useMutation } from '@tanstack/react-query';
import { authService } from '@/api/authService';
import { router } from '@/lib/router';

export const useLogout = () => {
  return useMutation({
    mutationFn: authService.postLogout,
    // postLogout이 성공/실패 관계없이 clearAuth()를 이미 호출하므로 항상 /login으로 이동
    onSettled: () => {
      router.navigate({ to: '/login' });
    },
  });
};
