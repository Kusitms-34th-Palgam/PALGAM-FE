import { render, screen } from '@testing-library/react';
import { LoginPage } from '@/widgets/login/LoginPage';

describe('LoginPage', () => {
  it('로그인 폼을 렌더한다', () => {
    render(<LoginPage />);

    expect(screen.getByRole('button', { name: '로그인' })).toBeInTheDocument();
  });
});
