import { render, screen } from '@testing-library/react';
import { BadgeNumber } from '@/components/BadgeNumber';

describe('BadgeNumber', () => {
  it('한 자리 숫자를 렌더하면 텍스트가 보이고 아이콘은 렌더되지 않는다', () => {
    const { container } = render(<BadgeNumber number={5} />);

    expect(screen.getByText('5')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('여러 자리 숫자를 렌더하면 텍스트가 그대로 보인다', () => {
    render(<BadgeNumber number={42} />);

    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('number가 기본 length(3)의 임계값(999)이면 오버플로우가 아니다', () => {
    const { container } = render(<BadgeNumber number={999} />);

    expect(screen.getByText('999')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('number가 임계값을 초과(1000)하면 "999"와 아이콘이 함께 렌더된다', () => {
    const { container } = render(<BadgeNumber number={1000} />);

    expect(screen.getByText('999')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('color 기본값(Red)이면 Red 배경/텍스트 클래스가 적용된다', () => {
    const { container } = render(<BadgeNumber number={5} />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('bg-background-primary');
    expect(screen.getByText('5')).toHaveClass('text-foreground-normal-reverse');
  });

  it('color="Neutral"이면 Neutral 배경/텍스트 클래스가 적용된다', () => {
    const { container } = render(<BadgeNumber number={5} color="Neutral" />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('bg-background-tetiary');
    expect(screen.getByText('5')).toHaveClass('text-foreground-normal');
  });

  it('length=2이면 임계값이 99로 바뀌어 99는 오버플로우가 아니다', () => {
    const { container } = render(<BadgeNumber number={99} length={2} />);

    expect(screen.getByText('99')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeInTheDocument();
  });

  it('length=2에서 number=100이면 "99"와 아이콘이 함께 렌더된다', () => {
    const { container } = render(<BadgeNumber number={100} length={2} />);

    expect(screen.getByText('99')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(
      <BadgeNumber number={5} className="custom-class" />
    );
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('custom-class');
  });
});
