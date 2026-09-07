import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { PagenationItem } from '@/components/PagenationItem';

describe('PagenationItem', () => {
  it('page prop 숫자가 텍스트로 그대로 렌더된다', () => {
    render(<PagenationItem page={3} />);

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it('active=false(default)일 때 aria-current 속성이 없고 hover 클래스가 적용된다', () => {
    render(<PagenationItem page={1} />);

    const button = screen.getByRole('button');

    expect(button).not.toHaveAttribute('aria-current');
    expect(button).toHaveClass('hover:bg-background-tetiary');
  });

  it('active=true일 때 aria-current="page"와 primary 토큰 클래스가 적용된다', () => {
    render(<PagenationItem page={1} active />);

    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('aria-current', 'page');
    expect(button).toHaveClass('bg-background-primary-lighter');
    expect(screen.getByText('1')).toHaveClass('text-foreground-primary');
  });

  it('클릭 시 onClick이 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<PagenationItem page={1} onClick={handleClick} />);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('onClick이 없을 때 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<PagenationItem page={1} />);

    await expect(user.click(screen.getByRole('button'))).resolves.not.toThrow();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    render(<PagenationItem page={1} className="custom-class" />);

    const button = screen.getByRole('button');

    expect(button).toHaveClass('custom-class');
    expect(button).toHaveClass('rounded');
  });
});
