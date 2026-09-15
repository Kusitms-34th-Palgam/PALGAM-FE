import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { LoginForm } from '@/widgets/login/LoginForm';

function renderLoginForm() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <LoginForm />
    </QueryClientProvider>
  );
}

describe('LoginForm', () => {
  it('이메일 형식이 올바르지 않은 채로 로그인 버튼을 클릭하면 헬퍼 텍스트가 나타난다', async () => {
    const user = userEvent.setup();
    renderLoginForm();

    await user.type(screen.getByLabelText('이메일'), 'invalid-email');
    await user.type(screen.getByLabelText('비밀번호'), 'password123');
    await user.click(screen.getByRole('button', { name: '로그인' }));

    expect(
      screen.getByText('형식에 맞는 이메일을 사용해 주세요')
    ).toBeInTheDocument();
  });

  it('이메일 형식이 올바른 채로 로그인 버튼을 클릭하면 헬퍼 텍스트가 나타나지 않는다', async () => {
    const user = userEvent.setup();
    renderLoginForm();

    await user.type(screen.getByLabelText('이메일'), 'test@example.com');
    await user.type(screen.getByLabelText('비밀번호'), 'password123');
    await user.click(screen.getByRole('button', { name: '로그인' }));

    expect(
      screen.queryByText('형식에 맞는 이메일을 사용해 주세요')
    ).not.toBeInTheDocument();
  });

  it('헬퍼 텍스트가 표시된 상태에서 이메일 입력값을 수정하면 헬퍼 텍스트가 사라진다', async () => {
    const user = userEvent.setup();
    renderLoginForm();
    const emailInput = screen.getByLabelText('이메일');

    await user.type(emailInput, 'invalid-email');
    await user.type(screen.getByLabelText('비밀번호'), 'password123');
    await user.click(screen.getByRole('button', { name: '로그인' }));
    expect(
      screen.getByText('형식에 맞는 이메일을 사용해 주세요')
    ).toBeInTheDocument();

    await user.type(emailInput, '.com');

    expect(
      screen.queryByText('형식에 맞는 이메일을 사용해 주세요')
    ).not.toBeInTheDocument();
  });

  it('이메일과 비밀번호가 모두 채워지면 로그인 버튼이 활성화된다', async () => {
    const user = userEvent.setup();
    renderLoginForm();

    await user.type(screen.getByLabelText('이메일'), 'test@example.com');
    await user.type(screen.getByLabelText('비밀번호'), 'password123');

    expect(screen.getByRole('button', { name: '로그인' })).toBeEnabled();
  });

  it('이메일 또는 비밀번호 중 하나라도 비어있으면 로그인 버튼이 비활성화된다', async () => {
    const user = userEvent.setup();
    renderLoginForm();

    await user.type(screen.getByLabelText('이메일'), 'test@example.com');

    expect(screen.getByRole('button', { name: '로그인' })).toBeDisabled();
  });

  it('입력 없이 로그인 버튼을 클릭해도 버튼이 비활성화 상태라 제출되지 않는다', async () => {
    renderLoginForm();

    expect(screen.getByRole('button', { name: '로그인' })).toBeDisabled();
    expect(
      screen.queryByText('형식에 맞는 이메일을 사용해 주세요')
    ).not.toBeInTheDocument();
  });

  it('자동 로그인 버튼을 클릭할 때마다 텍스트 색상 클래스가 토글된다', async () => {
    const user = userEvent.setup();
    renderLoginForm();
    const autoLoginButton = screen.getByRole('button', { name: '자동 로그인' });

    expect(autoLoginButton).toHaveClass('text-foreground-tetiary');

    await user.click(autoLoginButton);
    expect(autoLoginButton).toHaveClass('text-foreground-primary');

    await user.click(autoLoginButton);
    expect(autoLoginButton).toHaveClass('text-foreground-tetiary');
  });

  it('비밀번호 필드의 눈 아이콘을 클릭하면 input의 type이 password와 text로 토글된다', async () => {
    const user = userEvent.setup();
    renderLoginForm();
    const passwordInput = screen.getByLabelText('비밀번호');

    expect(passwordInput).toHaveAttribute('type', 'password');

    await user.click(screen.getByRole('button', { name: '비밀번호 보이기' }));
    expect(passwordInput).toHaveAttribute('type', 'text');

    await user.click(screen.getByRole('button', { name: '비밀번호 숨기기' }));
    expect(passwordInput).toHaveAttribute('type', 'password');
  });
});
