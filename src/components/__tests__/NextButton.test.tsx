import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { NextButton } from '@/components/NextButton';

describe('NextButton', () => {
  it('type prop을 전달하지 않으면 기본값 "button"으로 렌더된다', () => {
    render(<NextButton />);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('type prop을 전달하면 해당 값으로 오버라이드된다', () => {
    render(<NextButton type="submit" />);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<NextButton onClick={handleClick} />);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled=true이면 disabled 속성이 붙고 클릭해도 onClick이 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<NextButton disabled onClick={handleClick} />);
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    render(<NextButton className="custom-class" />);

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  it('명시하지 않은 button 속성도 rest spread로 그대로 전달된다', () => {
    render(<NextButton aria-label="다음" />);

    expect(screen.getByRole('button', { name: '다음' })).toBeInTheDocument();
  });
});
