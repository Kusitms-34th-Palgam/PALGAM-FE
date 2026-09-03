import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RadioGroup } from '@/components/RadioGroup';

describe('RadioGroup', () => {
  it('label, description 텍스트가 그대로 렌더된다', () => {
    render(<RadioGroup label="제목" description="설명" />);

    expect(screen.getByText('제목')).toBeInTheDocument();
    expect(screen.getByText('설명')).toBeInTheDocument();
  });

  it('size prop이 내부 RadioButton에 전달된다', () => {
    const { container } = render(
      <RadioGroup label="제목" description="설명" size="S" />
    );
    const outer = container.firstElementChild as HTMLElement;
    const radioButton = outer.firstElementChild as HTMLElement;

    expect(radioButton.className).toContain('size-5');
  });

  it('checked prop이 내부 RadioButton에 전달된다', () => {
    const { container } = render(
      <RadioGroup label="제목" description="설명" checked />
    );
    const outer = container.firstElementChild as HTMLElement;
    const radioButton = outer.firstElementChild as HTMLElement;

    expect(radioButton.querySelector('div')).toBeInTheDocument();
  });

  it('disabled prop이 내부 RadioButton에 전달된다', () => {
    const { container } = render(
      <RadioGroup label="제목" description="설명" disabled />
    );
    const outer = container.firstElementChild as HTMLElement;
    const radioButton = outer.firstElementChild as HTMLElement;

    expect(radioButton.className).toContain('bg-background-secondary-darker');
  });

  it('props 생략 시 기본값(size=M, checked=false, disabled=false) 조합으로 RadioButton이 렌더된다', () => {
    const { container } = render(
      <RadioGroup label="제목" description="설명" />
    );
    const outer = container.firstElementChild as HTMLElement;
    const radioButton = outer.firstElementChild as HTMLElement;

    expect(radioButton.className).toContain('size-6');
    expect(radioButton.querySelector('div')).not.toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 최상위 div에 병합된다', () => {
    const { container } = render(
      <RadioGroup label="제목" description="설명" className="custom-class" />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('custom-class');
  });

  it('클릭 시 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <RadioGroup label="제목" description="설명" onClick={handleClick} />
    );

    await user.click(screen.getByText('제목'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('disabled 상태에서는 클릭해도 onClick이 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <RadioGroup
        label="제목"
        description="설명"
        disabled
        onClick={handleClick}
      />
    );

    await user.click(screen.getByText('제목'));

    expect(handleClick).not.toHaveBeenCalled();
  });
});
