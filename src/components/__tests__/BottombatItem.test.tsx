import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { BottombatItem } from '@/components/BottombatItem';

describe('BottombatItem', () => {
  it('text 텍스트가 그대로 렌더된다', () => {
    render(
      <BottombatItem icon={<span>icon</span>} text="탐색" label="탐색하기" />
    );

    expect(screen.getByText('탐색')).toBeInTheDocument();
  });

  it('icon prop으로 전달한 요소가 렌더된다', () => {
    render(
      <BottombatItem icon={<span>icon</span>} text="탐색" label="탐색하기" />
    );

    expect(screen.getByText('icon')).toBeInTheDocument();
  });

  it('label 텍스트가 role="tooltip" 요소로 렌더되고 버튼의 aria-describedby가 이를 가리킨다', () => {
    render(
      <BottombatItem icon={<span>icon</span>} text="탐색" label="탐색하기" />
    );

    const button = screen.getByRole('button');
    const tooltip = screen.getByRole('tooltip');

    expect(tooltip).toHaveTextContent('탐색하기');
    expect(button).toHaveAttribute('aria-describedby', tooltip.id);
  });

  it('type 미지정(기본값 General)일 때 General 전용 클래스가 적용된다', () => {
    render(
      <BottombatItem icon={<span>icon</span>} text="탐색" label="탐색하기" />
    );

    const button = screen.getByRole('button');

    expect(button).toHaveClass('gap-2.5');
    expect(button).toHaveClass('text-foreground-normal');
  });

  it('type="PositioningMap"일 때 PositioningMap 전용 클래스가 적용된다', () => {
    render(
      <BottombatItem
        icon={<span>icon</span>}
        text="탐색"
        label="탐색하기"
        type="PositioningMap"
      />
    );

    const button = screen.getByRole('button');

    expect(button).toHaveClass('gap-1');
    expect(button).toHaveClass('text-foreground-primary');
  });

  it('selected 미지정(기본값 false)일 때 aria-pressed="false"이고 선택 배경 클래스가 없다', () => {
    render(
      <BottombatItem icon={<span>icon</span>} text="탐색" label="탐색하기" />
    );

    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).not.toHaveClass('bg-background-primary-lighter');
  });

  it('selected=true일 때 aria-pressed="true"와 선택 배경 클래스가 적용된다', () => {
    render(
      <BottombatItem
        icon={<span>icon</span>}
        text="탐색"
        label="탐색하기"
        selected
      />
    );

    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('bg-background-primary-lighter');
  });

  it('클릭 시 onClick이 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <BottombatItem
        icon={<span>icon</span>}
        text="탐색"
        label="탐색하기"
        onClick={handleClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('onClick이 없을 때 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(
      <BottombatItem icon={<span>icon</span>} text="탐색" label="탐색하기" />
    );

    await expect(user.click(screen.getByRole('button'))).resolves.not.toThrow();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    render(
      <BottombatItem
        icon={<span>icon</span>}
        text="탐색"
        label="탐색하기"
        className="custom-class"
      />
    );

    const button = screen.getByRole('button');

    expect(button).toHaveClass('custom-class');
    expect(button).toHaveClass('rounded');
  });

  it('icon만 전달했을 때 icon은 렌더되고 text용 p 요소는 렌더되지 않는다', () => {
    const { container } = render(
      <BottombatItem icon={<span>icon</span>} label="탐색하기" />
    );

    expect(screen.getByText('icon')).toBeInTheDocument();
    expect(container.querySelector('p.text-body-2')).not.toBeInTheDocument();
  });

  it('text만 전달했을 때(icon 생략) text는 렌더되고 icon 요소는 렌더되지 않는다', () => {
    render(<BottombatItem text="탐색" label="탐색하기" />);

    const button = screen.getByRole('button');

    expect(screen.getByText('탐색')).toBeInTheDocument();
    expect(button.children).toHaveLength(2);
  });
});
