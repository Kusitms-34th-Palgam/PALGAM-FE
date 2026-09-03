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

  it('라디오 버튼(아이콘) 클릭 시 onChange가 반전된 checked 값과 함께 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <RadioGroup
        label="제목"
        description="설명"
        checked={false}
        onChange={handleChange}
      />
    );

    await user.click(screen.getByRole('radio'));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('label 텍스트 클릭 시 onChange가 반전된 checked 값과 함께 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <RadioGroup
        label="제목"
        description="설명"
        checked={false}
        onChange={handleChange}
      />
    );

    await user.click(screen.getByText('제목'));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('disabled 상태에서 라디오 버튼(아이콘)을 클릭해도 onChange가 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <RadioGroup
        label="제목"
        description="설명"
        disabled
        onChange={handleChange}
      />
    );

    await user.click(screen.getByRole('radio'));

    expect(handleChange).not.toHaveBeenCalled();
  });

  it('disabled 상태에서 텍스트를 클릭해도 onChange가 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <RadioGroup
        label="제목"
        description="설명"
        disabled
        onChange={handleChange}
      />
    );

    await user.click(screen.getByText('제목'));

    expect(handleChange).not.toHaveBeenCalled();
  });
});
