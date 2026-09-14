import { render } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { Checkbox } from '@/components/Checkbox';

describe('Checkbox', () => {
  it('props 생략 시 기본값(M 사이즈)으로 렌더되고 체크 아이콘이 없다', () => {
    const { container } = render(<Checkbox />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('size-6');
    expect(outer.querySelector('svg')).not.toBeInTheDocument();
  });

  it('size="S"일 때 size-5 클래스가 적용된다', () => {
    const { container } = render(<Checkbox size="S" />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('size-5');
  });

  it('checked=true일 때 체크 아이콘이 렌더된다', () => {
    const { container } = render(<Checkbox checked onChange={() => {}} />);

    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('checked=false일 때 체크 아이콘이 렌더되지 않는다', () => {
    const { container } = render(
      <Checkbox checked={false} onChange={() => {}} />
    );

    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('disabled=true일 때 disabled 전용 배경/보더 클래스가 적용된다', () => {
    const { container } = render(<Checkbox disabled />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('bg-background-tetiary');
    expect(outer.className).toContain('border-border-quanternary');
  });

  it('disabled=true + checked=true일 때 checked 스타일 대신 disabled 스타일이 우선 적용된다', () => {
    const { container } = render(
      <Checkbox disabled checked onChange={() => {}} />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('bg-background-tetiary');
    expect(outer.className).not.toContain('border-border-primary');
  });

  it('클릭하면 onChange가 반전된 checked 값과 함께 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const { getByRole } = render(
      <Checkbox checked={false} onChange={handleChange} />
    );

    await user.click(getByRole('checkbox'));

    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('disabled 상태에서는 클릭해도 onChange가 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    const { getByRole } = render(<Checkbox disabled onChange={handleChange} />);

    await user.click(getByRole('checkbox'));

    expect(handleChange).not.toHaveBeenCalled();
  });

  it('label을 주면 sr-only input의 접근 가능한 이름이 된다', () => {
    const { getByRole } = render(<Checkbox label="냉장고" />);

    expect(getByRole('checkbox', { name: '냉장고' })).toBeInTheDocument();
  });

  it('shape="circle" + checked=false일 때 기본 색상 클래스가 적용되고 아이콘은 항상 렌더된다', () => {
    const { container } = render(<Checkbox shape="circle" />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('text-foreground-tetiary');
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('shape="circle" + checked=true일 때 선택 색상 클래스가 적용된다', () => {
    const { container } = render(
      <Checkbox shape="circle" checked onChange={() => {}} />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('text-foreground-primary');
  });

  it('shape="circle" + disabled + checked=true일 때 disabled 전용 스타일이 없어 default와 동일하게 유지된다', () => {
    const { container } = render(
      <Checkbox shape="circle" disabled checked onChange={() => {}} />
    );
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('text-foreground-tetiary');
    expect(outer.className).not.toContain('text-foreground-primary');
  });

  it('shape="circle" + size="XS"일 때 아이콘에 size-4 클래스가 적용된다', () => {
    const { container } = render(<Checkbox shape="circle" size="XS" />);
    const icon = container.querySelector('svg');

    expect(icon).toHaveClass('size-4');
  });
});
