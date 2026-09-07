import { render, screen } from '@testing-library/react';
import { Badge } from '@/components/Badge';

describe('Badge', () => {
  it('props 생략 시 기본값(M / Strong / Red)으로 렌더된다', () => {
    const { container } = render(<Badge />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('h-8', 'text-body-1');
    expect(badge).toHaveClass('bg-background-primary-darker');
    expect(badge).toHaveClass('text-foreground-normal-reverse');
  });

  it('size="S"이면 S 사이즈 클래스가 적용된다', () => {
    const { container } = render(<Badge size="S" />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('h-6', 'text-body-4');
  });

  it('tone="Light" color="Red"이면 Light×Red 배경/글자 클래스가 적용된다', () => {
    const { container } = render(<Badge tone="Light" color="Red" />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('bg-background-primary-lighter');
    expect(badge).toHaveClass('text-foreground-primary');
  });

  it('tone="Light" color="Dark"이면 Light×Dark 배경/글자 클래스가 적용된다', () => {
    const { container } = render(<Badge tone="Light" color="Dark" />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('bg-background-tetiary');
    expect(badge).toHaveClass('text-foreground-secondary');
  });

  it('tone="Strong" color="Dark"이면 Strong×Dark 배경/글자 클래스가 적용된다', () => {
    const { container } = render(<Badge tone="Strong" color="Dark" />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('bg-background-normal-inverse');
    expect(badge).toHaveClass('text-foreground-normal-reverse');
  });

  it('children으로 전달한 텍스트가 렌더된다', () => {
    render(<Badge>NEW</Badge>);

    expect(screen.getByText('NEW')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(<Badge className="custom-class" />);
    const badge = container.firstElementChild as HTMLElement;

    expect(badge).toHaveClass('custom-class');
  });
});
