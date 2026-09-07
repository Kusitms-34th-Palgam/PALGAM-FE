import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SolidButton } from '@/components/SolidButton';

describe('SolidButton', () => {
  it('children으로 전달한 라벨이 role="button"으로 렌더된다', () => {
    render(<SolidButton>버튼</SolidButton>);

    expect(screen.getByRole('button', { name: '버튼' })).toBeInTheDocument();
  });

  it('기본 type은 "button"이라 form 안에서 submit되지 않는다', () => {
    render(<SolidButton>버튼</SolidButton>);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('type="submit"을 전달하면 그대로 반영된다', () => {
    render(<SolidButton type="submit">버튼</SolidButton>);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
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

  it('기본적으로 좌·우 내장 아이콘(svg) 2개가 렌더된다', () => {
    const { container } = render(<SolidButton>버튼</SolidButton>);

    expect(container.querySelectorAll('svg')).toHaveLength(2);
  });

  it('leftIcon={false} rightIcon={false}면 아이콘이 렌더되지 않는다', () => {
    const { container } = render(
      <SolidButton leftIcon={false} rightIcon={false}>
        버튼
      </SolidButton>
    );

    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('leftIcon에 커스텀 아이콘을 전달하면 기본 아이콘 대신 그 아이콘이 렌더된다', () => {
    render(
      <SolidButton leftIcon={<span data-testid="custom-icon" />}>
        버튼
      </SolidButton>
    );

    expect(screen.getByTestId('custom-icon')).toBeInTheDocument();
  });

  it('disabled=true이면 variant와 무관하게 disabled 전용 배경 클래스가 적용된다', () => {
    render(
      <SolidButton variant="primary" disabled>
        버튼
      </SolidButton>
    );

    expect(screen.getByRole('button')).toHaveClass(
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

    expect(button).toHaveClass('bg-background-primary-strong');
    expect(button).not.toHaveClass('hover:bg-background-primary-darker');
  });

  it('size="S"이면 해당 사이즈 클래스(h-8)가 적용된다', () => {
    render(<SolidButton size="S">버튼</SolidButton>);

    expect(screen.getByRole('button')).toHaveClass('h-8');
  });

  it('variant="tertiary" 기본 상태에서 border 클래스가 적용된다', () => {
    render(<SolidButton variant="tertiary">버튼</SolidButton>);

    expect(screen.getByRole('button')).toHaveClass('border-border-secondary');
  });

  it('secondary·tertiary 텍스트는 foreground-secondary 색을 쓴다', () => {
    const { rerender } = render(
      <SolidButton variant="secondary">버튼</SolidButton>
    );
    expect(screen.getByRole('button')).toHaveClass('text-foreground-secondary');

    rerender(<SolidButton variant="tertiary">버튼</SolidButton>);
    expect(screen.getByRole('button')).toHaveClass('text-foreground-secondary');
  });

  it('secondary 기본 배경은 background-secondary-darker다', () => {
    render(<SolidButton variant="secondary">버튼</SolidButton>);

    expect(screen.getByRole('button')).toHaveClass(
      'bg-background-secondary-darker'
    );
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    render(<SolidButton className="custom-class">버튼</SolidButton>);

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });
});
