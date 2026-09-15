import { MutationCache, QueryCache, QueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { router } from '@/lib/router';

const extractMessage = (error: unknown): string | undefined => {
  if (!axios.isAxiosError(error)) return undefined;
  const data = error.response?.data as { message?: string } | undefined;
  return data?.message;
};

const handleGlobalError = (
  error: unknown,
  meta: Record<string, unknown> | undefined
) => {
  if (meta?.skipGlobalError) return;

  if (!axios.isAxiosError(error)) {
    alert('알 수 없는 오류가 발생했습니다.');
    return;
  }

  const status = error.response?.status;

  if (status === 401) {
    // baseApi 인터셉터가 refresh까지 실패했을 때만 도달 (로그인 실패 문구는 LoginForm이 skipGlobalError로 별도 처리)
    alert(
      extractMessage(error) ?? '세션이 만료되었습니다. 다시 로그인해 주세요.'
    );
    router.navigate({ to: '/login' });
    return;
  }

  if (status !== undefined && status >= 500) {
    alert('서버 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
    return;
  }

  alert(extractMessage(error) ?? '요청 처리 중 오류가 발생했습니다.');
};

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: false },
  },
  queryCache: new QueryCache({
    onError: (error, query) => handleGlobalError(error, query.meta),
  }),
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) =>
      handleGlobalError(error, mutation.meta),
  }),
});
