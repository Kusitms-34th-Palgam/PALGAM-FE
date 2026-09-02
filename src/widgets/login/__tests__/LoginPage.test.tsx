import { render, screen } from '@testing-library/react';
import { LoginPage } from '@/widgets/login/LoginPage';

describe('LoginPage', () => {
  it('라벨을 렌더한다', () => {
    render(<LoginPage />);

    expect(screen.getByText('Login')).toBeInTheDocument();
  });
});
