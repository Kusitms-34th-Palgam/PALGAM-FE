import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SolidButton } from '@/components/SolidButton';

describe('SolidButton', () => {
  it('children으로 전달한 라벨이 role="button"으로 렌더된다', () => {
    render(<SolidButton>버튼</SolidButton>);

    expect(screen.getByRole('button', { name: '버튼' })).toBeInTheDocument();
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<SolidButton onClick={handleClick}>버튼</SolidButton>);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled=true이면 disabled 속성이 붙고 클릭해도 onClick이 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <SolidButton disabled onClick={handleClick}>
        버튼
      </SolidButton>
    );
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('leftIcon / rightIcon으로 전달한 노드가 각각 렌더된다', () => {
    render(
      <SolidButton
        leftIcon={<svg data-testid="left" />}
        rightIcon={<svg data-testid="right" />}
      >
        버튼
      </SolidButton>
    );

    expect(screen.getByTestId('left')).toBeInTheDocument();
    expect(screen.getByTestId('right')).toBeInTheDocument();
  });

  it('아이콘을 전달하지 않으면 아이콘 slot이 렌더되지 않는다', () => {
    const { container } = render(<SolidButton>버튼</SolidButton>);

    expect(container.querySelector('span')).not.toBeInTheDocument();
  });

  it('disabled=true이면 variant와 무관하게 disabled 전용 배경 클래스가 적용된다', () => {
    render(
      <SolidButton variant="primary" disabled>
        버튼
      </SolidButton>
    );

    expect(screen.getByRole('button').className).toContain(
      'bg-background-tetiary-darker'
    );
  });

  it('selected=true이면 hover 스타일 대신 selected 전용 배경 클래스가 적용된다', () => {
    render(
      <SolidButton variant="primary" selected>
        버튼
      </SolidButton>
    );
    const button = screen.getByRole('button');

    expect(button.className).toContain('bg-background-primary-strong');
    expect(button.className).not.toContain(
      'hover:bg-background-primary-darker'
    );
  });

  it('size="S"이면 해당 사이즈 클래스(h-8)가 적용된다', () => {
    render(<SolidButton size="S">버튼</SolidButton>);

    expect(screen.getByRole('button').className).toContain('h-8');
  });

  it('variant="tertiary" 기본 상태에서 border 클래스가 적용된다', () => {
    render(<SolidButton variant="tertiary">버튼</SolidButton>);

    expect(screen.getByRole('button').className).toContain('border-gray-200');
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    render(<SolidButton className="custom-class">버튼</SolidButton>);

    expect(screen.getByRole('button').className).toContain('custom-class');
  });
});
