import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { TextButton } from '@/components/TextButton';

describe('TextButton', () => {
  it('children으로 전달한 라벨이 role="button"으로 렌더된다', () => {
    render(<TextButton>버튼</TextButton>);

    expect(screen.getByRole('button', { name: '버튼' })).toBeInTheDocument();
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<TextButton onClick={handleClick}>버튼</TextButton>);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled=true이면 disabled 속성이 붙고 클릭해도 onClick이 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <TextButton disabled onClick={handleClick}>
        버튼
      </TextButton>
    );
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('leftIcon / rightIcon으로 전달한 노드가 각각 렌더된다', () => {
    render(
      <TextButton
        leftIcon={<svg data-testid="left" />}
        rightIcon={<svg data-testid="right" />}
      >
        버튼
      </TextButton>
    );

    expect(screen.getByTestId('left')).toBeInTheDocument();
    expect(screen.getByTestId('right')).toBeInTheDocument();
  });

  it('아이콘을 전달하지 않으면 아이콘 slot이 렌더되지 않는다', () => {
    const { container } = render(<TextButton>버튼</TextButton>);

    expect(container.querySelector('span')).not.toBeInTheDocument();
  });

  it('기본 상태(primary)에서는 primary 텍스트색과 hover 배경만 적용되고 상시 배경은 없다', () => {
    render(<TextButton variant="primary">버튼</TextButton>);
    const className = screen.getByRole('button').className;

    expect(className).toContain('text-foreground-primary');
    expect(className).toContain('hover:bg-background-secondary');
    expect(className).not.toContain('bg-background-primary-lighter');
    expect(className).not.toContain('bg-background-normal');
  });

  it('selected=true이면 variant별 selected 배경/텍스트 클래스가 적용된다', () => {
    const { rerender } = render(
      <TextButton variant="primary" selected>
        버튼
      </TextButton>
    );
    expect(screen.getByRole('button').className).toContain(
      'bg-background-primary-lighter'
    );

    rerender(
      <TextButton variant="secondary" selected>
        버튼
      </TextButton>
    );
    expect(screen.getByRole('button').className).toContain('bg-gray-300');
  });

  it('disabled=true이면 variant별 disabled 배경/텍스트 클래스가 적용된다', () => {
    const { rerender } = render(
      <TextButton variant="primary" disabled>
        버튼
      </TextButton>
    );
    const primaryClass = screen.getByRole('button').className;
    expect(primaryClass).toContain('bg-background-normal');
    expect(primaryClass).toContain('text-foreground-tetiary');

    rerender(
      <TextButton variant="secondary" disabled>
        버튼
      </TextButton>
    );
    expect(screen.getByRole('button').className).toContain('bg-gray-000');
  });

  it('selected와 disabled가 함께면 disabled 스타일이 우선한다', () => {
    render(
      <TextButton variant="primary" selected disabled>
        버튼
      </TextButton>
    );
    const className = screen.getByRole('button').className;

    expect(className).toContain('bg-background-normal');
    expect(className).not.toContain('bg-background-primary-lighter');
  });

  it('size="S"이면 해당 사이즈 클래스(h-5)가 적용된다', () => {
    render(<TextButton size="S">버튼</TextButton>);

    expect(screen.getByRole('button').className).toContain('h-5');
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    render(<TextButton className="custom-class">버튼</TextButton>);

    expect(screen.getByRole('button').className).toContain('custom-class');
  });
});
