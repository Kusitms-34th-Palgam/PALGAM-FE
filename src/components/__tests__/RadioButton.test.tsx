import { render } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { RadioButton } from '@/components/RadioButton';

describe('RadioButton', () => {
  it('props 생략 시 기본값(M 사이즈)으로 렌더되고 dot이 없다', () => {
    const { container } = render(<RadioButton />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('size-6');
    expect(outer.querySelector('div')).not.toBeInTheDocument();
  });

  it('size="S"일 때 size-5 클래스가 적용된다', () => {
    const { container } = render(<RadioButton size="S" />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('size-5');
  });

  it('checked=true일 때 내부 dot 요소가 렌더된다', () => {
    const { container } = render(<RadioButton checked />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.querySelector('div')).toBeInTheDocument();
  });

  it('checked=false일 때 내부 dot 요소가 렌더되지 않는다', () => {
    const { container } = render(<RadioButton checked={false} />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.querySelector('div')).not.toBeInTheDocument();
  });

  it('disabled=true일 때 disabled 전용 배경/보더 클래스가 적용된다', () => {
    const { container } = render(<RadioButton disabled />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('bg-background-secondary-darker');
    expect(outer.className).toContain('border-border-quanternary');
  });

  it('disabled=true + checked=true일 때 checked 스타일 대신 disabled 스타일이 우선 적용되고, dot 색상도 disabled용이다', () => {
    const { container } = render(<RadioButton disabled checked />);
    const outer = container.firstElementChild as HTMLElement;
    const dot = outer.querySelector('div') as HTMLElement;

    expect(outer.className).toContain('bg-background-secondary-darker');
    expect(outer.className).not.toContain('border-border-primary');
    expect(dot.className).toContain('bg-foreground-tetiary-lighter');
  });

  it('size="S" + checked=true 조합에서 dot 사이즈 클래스가 size-2.5로 렌더된다', () => {
    const { container } = render(<RadioButton size="S" checked />);
    const outer = container.firstElementChild as HTMLElement;
    const dot = outer.querySelector('div') as HTMLElement;

    expect(dot.className).toContain('size-2.5');
  });

  it('className prop으로 전달한 커스텀 클래스가 최종 className에 병합된다', () => {
    const { container } = render(<RadioButton className="custom-class" />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('custom-class');
  });

  it('실제 input[type="radio"]로 렌더된다', () => {
    const { getByRole } = render(<RadioButton />);

    expect(getByRole('radio')).toBeInTheDocument();
  });

  it('클릭하면 onChange가 true와 함께 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const { getByRole } = render(
      <RadioButton checked={false} onChange={handleChange} />
    );

    await user.click(getByRole('radio'));

    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('disabled 상태에서는 클릭해도 onChange가 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const { getByRole } = render(
      <RadioButton disabled onChange={handleChange} />
    );

    await user.click(getByRole('radio'));

    expect(handleChange).not.toHaveBeenCalled();
  });
});
