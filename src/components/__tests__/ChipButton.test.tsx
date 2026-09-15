import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ChipButton } from '@/components/ChipButton';

describe('ChipButton', () => {
  it('children으로 전달한 라벨이 role="button"으로 렌더된다', () => {
    render(<ChipButton>칩</ChipButton>);

    expect(screen.getByRole('button', { name: '칩' })).toBeInTheDocument();
  });

  it('기본 type은 "button"이라 form 안에서 submit되지 않는다', () => {
    render(<ChipButton>칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('type="submit"을 전달하면 그대로 반영된다', () => {
    render(<ChipButton type="submit">칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'submit');
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<ChipButton onClick={handleClick}>칩</ChipButton>);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled=true이면 disabled 속성이 붙고 클릭해도 onClick이 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <ChipButton disabled onClick={handleClick}>
        칩
      </ChipButton>
    );
    const button = screen.getByRole('button');

    expect(button).toBeDisabled();
    await user.click(button);
    expect(handleClick).not.toHaveBeenCalled();
  });

  it('기본 size는 L이며 L 사이즈 클래스가 적용된다', () => {
    render(<ChipButton>칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveClass(
      'px-4',
      'py-3',
      'text-body-1'
    );
  });

  it('size="M"이면 M 사이즈 클래스가 적용된다', () => {
    render(<ChipButton size="M">칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveClass(
      'px-3.5',
      'py-2.5',
      'text-body-2'
    );
  });

  it('size="S"이면 S 사이즈 클래스가 적용된다', () => {
    render(<ChipButton size="S">칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveClass('p-2.5', 'text-body-4');
  });

  it('size="XS"이면 XS 사이즈 클래스가 적용된다', () => {
    render(<ChipButton size="XS">칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveClass(
      'px-2.5',
      'py-1',
      'text-body-4'
    );
  });

  it('selected=false(기본)이면 비선택 배경·텍스트 클래스가 적용된다', () => {
    render(<ChipButton>칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveClass(
      'bg-background-secondary',
      'text-foreground-tetiary'
    );
  });

  it('selected=true이면 선택 전용 배경·텍스트 클래스가 적용된다', () => {
    render(<ChipButton selected>칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveClass(
      'bg-background-primary',
      'text-foreground-normal-reverse'
    );
  });

  it('disabled=true이면 selected 여부와 무관하게 disabled 전용 배경 클래스가 적용된다', () => {
    render(
      <ChipButton selected disabled>
        칩
      </ChipButton>
    );
    const button = screen.getByRole('button');

    expect(button).toHaveClass(
      'bg-background-tetiary',
      'text-foreground-tetiary'
    );
    expect(button).not.toHaveClass('bg-background-primary');
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    render(<ChipButton className="custom-class">칩</ChipButton>);

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });
});
