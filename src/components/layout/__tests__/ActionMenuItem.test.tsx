import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ActionMenuItem } from '@/components/layout/ActionMenuItem';

describe('ActionMenuItem', () => {
  it('title과 icon이 정상적으로 렌더된다', () => {
    render(<ActionMenuItem icon={<span>icon</span>} title="설정" />);

    expect(screen.getByText('설정')).toBeInTheDocument();
    expect(screen.getByText('icon')).toBeInTheDocument();
  });

  it('ChevronS 아이콘이 항상 렌더된다', () => {
    const { container } = render(
      <ActionMenuItem icon={<span>icon</span>} title="설정" />
    );

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('클릭 시 전달된 onClick이 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <ActionMenuItem
        icon={<span>icon</span>}
        title="설정"
        onClick={handleClick}
      />
    );

    await user.click(screen.getByRole('button', { name: /설정/ }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled 상태에서는 disabled 속성이 적용되고 클릭해도 onClick이 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <ActionMenuItem
        icon={<span>icon</span>}
        title="설정"
        disabled
        onClick={handleClick}
      />
    );

    const button = screen.getByRole('button', { name: /설정/ });
    expect(button).toBeDisabled();

    await user.click(button);

    expect(handleClick).not.toHaveBeenCalled();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    render(
      <ActionMenuItem
        icon={<span>icon</span>}
        title="설정"
        className="custom-class"
      />
    );

    const button = screen.getByRole('button', { name: /설정/ });
    expect(button).toHaveClass('custom-class');
    expect(button).toHaveClass('rounded');
  });

  it('type prop 미지정 시 기본값 button이 적용되고, 지정 시 오버라이드된다', () => {
    const { rerender } = render(
      <ActionMenuItem icon={<span>icon</span>} title="설정" />
    );

    expect(screen.getByRole('button', { name: /설정/ })).toHaveAttribute(
      'type',
      'button'
    );

    rerender(
      <ActionMenuItem icon={<span>icon</span>} title="설정" type="submit" />
    );

    expect(screen.getByRole('button', { name: /설정/ })).toHaveAttribute(
      'type',
      'submit'
    );
  });
});
