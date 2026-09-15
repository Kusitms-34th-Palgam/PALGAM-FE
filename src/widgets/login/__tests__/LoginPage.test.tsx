import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { LoginPage } from '@/widgets/login/LoginPage';

describe('LoginPage', () => {
  it('로그인 폼을 렌더한다', () => {
    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <LoginPage />
      </QueryClientProvider>
    );

    expect(screen.getByRole('button', { name: '로그인' })).toBeInTheDocument();
  });
});
