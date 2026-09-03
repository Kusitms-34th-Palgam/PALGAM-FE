import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CheckboxGroup } from '@/components/CheckboxGroup';

describe('CheckboxGroup', () => {
  it('label, description 텍스트가 그대로 렌더된다', () => {
    render(<CheckboxGroup label="제목" description="설명" />);

    expect(screen.getByText('제목')).toBeInTheDocument();
    expect(screen.getByText('설명')).toBeInTheDocument();
  });

  it('size="S"일 때 내부 Checkbox에 size-5 클래스가 적용된다', () => {
    const { container } = render(
      <CheckboxGroup label="제목" description="설명" size="S" />
    );
    const checkboxLabel = container.querySelector('label') as HTMLElement;

    expect(checkboxLabel.className).toContain('size-5');
  });

  it('checked=true일 때 내부 Checkbox에 체크 아이콘이 렌더된다', () => {
    const { container } = render(
      <CheckboxGroup
        label="제목"
        description="설명"
        checked
        onChange={() => {}}
      />
    );

    expect(container.querySelector('img')).toBeInTheDocument();
  });

  it('disabled=true일 때 내부 Checkbox에 disabled 전용 클래스가 적용된다', () => {
    const { container } = render(
      <CheckboxGroup label="제목" description="설명" disabled />
    );
    const checkboxLabel = container.querySelector('label') as HTMLElement;

    expect(checkboxLabel.className).toContain('bg-background-tetiary');
  });

  it('props 생략 시 기본값(size=M, checked=false, disabled=false) 조합으로 렌더된다', () => {
    const { container } = render(
      <CheckboxGroup label="제목" description="설명" />
    );
    const checkboxLabel = container.querySelector('label') as HTMLElement;

    expect(checkboxLabel.className).toContain('size-6');
    expect(container.querySelector('img')).not.toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 최상위 div에 병합된다', () => {
    const { container } = render(
      <CheckboxGroup label="제목" description="설명" className="custom-class" />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('custom-class');
  });

  it('체크박스(아이콘) 클릭 시 onChange가 반전된 checked 값과 함께 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <CheckboxGroup
        label="제목"
        description="설명"
        checked={false}
        onChange={handleChange}
      />
    );

    await user.click(screen.getByRole('checkbox'));

    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('label 텍스트 클릭 시 onChange가 반전된 checked 값과 함께 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <CheckboxGroup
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

  it('disabled 상태에서 체크박스(아이콘)를 클릭해도 onChange가 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <CheckboxGroup
        label="제목"
        description="설명"
        disabled
        onChange={handleChange}
      />
    );

    await user.click(screen.getByRole('checkbox'));

    expect(handleChange).not.toHaveBeenCalled();
  });

  it('disabled 상태에서 텍스트를 클릭해도 onChange가 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <CheckboxGroup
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
