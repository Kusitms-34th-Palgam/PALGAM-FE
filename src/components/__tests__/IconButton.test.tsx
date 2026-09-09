import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { IconButton } from '@/components/IconButton';

describe('IconButton', () => {
  it('기본 props로 렌더하면 role="button"으로 렌더되고 아이콘이 보인다', () => {
    const { container } = render(<IconButton />);

    expect(screen.getByRole('button')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('기본 type은 "button"이다', () => {
    render(<IconButton />);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('selected=false(기본)이면 비선택 전용 클래스가 적용된다', () => {
    render(<IconButton />);

    expect(screen.getByRole('button')).toHaveClass(
      'text-foreground-tetiary',
      'hover:text-foreground-tetiary-lighter'
    );
  });

  it('selected=true이면 선택 전용 클래스가 적용되고 배경색은 없다', () => {
    render(<IconButton selected />);

    const button = screen.getByRole('button');
    expect(button).toHaveClass('text-foreground-primary');
    expect(button.className).not.toMatch(/bg-/);
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<IconButton onClick={handleClick} />);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled=true이면 disabled 속성이 붙고 클릭해도 onClick이 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<IconButton disabled onClick={handleClick} />);
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    render(<IconButton className="custom-class" />);

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });
});
