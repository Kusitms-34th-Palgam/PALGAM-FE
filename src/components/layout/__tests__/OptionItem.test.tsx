import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { OptionItem } from '@/components/layout/OptionItem';

describe('OptionItem', () => {
  it('text가 그대로 렌더된다', () => {
    render(<OptionItem text="전자레인지" />);

    expect(screen.getByText('전자레인지')).toBeInTheDocument();
  });

  it('빈 문자열 text를 전달해도 에러 없이 렌더된다', () => {
    expect(() => render(<OptionItem text="" />)).not.toThrow();
  });

  it('selected 생략 시 기본값(false)으로 렌더되어 aria-pressed="false"이다', () => {
    render(<OptionItem text="전자레인지" />);

    expect(screen.getByRole('button', { pressed: false })).toBeInTheDocument();
  });

  it('selected=true이면 aria-pressed="true"이고 선택 배경 클래스가 적용된다', () => {
    render(<OptionItem text="전자레인지" selected />);
    const button = screen.getByRole('button', { pressed: true });

    expect(button).toHaveClass('bg-background-secondary');
  });

  it('selected=false이면 aria-pressed="false"이고 hover 클래스가 적용된다', () => {
    render(<OptionItem text="전자레인지" selected={false} />);
    const button = screen.getByRole('button', { pressed: false });

    expect(button).toHaveClass('hover:bg-background-tetiary');
  });

  it('버튼 클릭 시 onClick이 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<OptionItem text="전자레인지" onClick={handleClick} />);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('onClick이 없을 때 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<OptionItem text="전자레인지" />);

    await expect(user.click(screen.getByRole('button'))).resolves.not.toThrow();
  });

  it('className prop으로 전달한 커스텀 클래스가 button에 병합된다', () => {
    render(<OptionItem text="전자레인지" className="custom-class" />);

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });
});
