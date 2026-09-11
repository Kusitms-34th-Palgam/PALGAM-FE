import { render } from '@testing-library/react';
import { MiniBar } from '@/components/MiniBar';

describe('MiniBar', () => {
  it('기본 props(value만 전달)로 렌더하면 기본 color(Red)와 트랙 클래스가 적용된다', () => {
    const { container } = render(<MiniBar value={50} />);
    const track = container.firstElementChild as HTMLElement;
    const fill = track.firstElementChild as HTMLElement;

    expect(track).toHaveClass(
      'bg-background-secondary',
      'w-full',
      'rounded-xs'
    );
    expect(fill).toHaveClass('bg-foreground-primary');
  });

  it('value=0이면 채움 바 width가 0%로 렌더된다', () => {
    const { container } = render(<MiniBar value={0} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveStyle({ width: '0%' });
  });

  it('value=100이면 채움 바 width가 100%로 렌더된다', () => {
    const { container } = render(<MiniBar value={100} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveStyle({ width: '100%' });
  });

  it('value가 100을 초과하면 100%로 clamp되어 렌더된다', () => {
    const { container } = render(<MiniBar value={150} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveStyle({ width: '100%' });
  });

  it('value가 음수이면 0%로 clamp되어 렌더된다', () => {
    const { container } = render(<MiniBar value={-20} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveStyle({ width: '0%' });
  });

  it('color="Dark"이면 Dark 채움 클래스가 적용된다', () => {
    const { container } = render(<MiniBar value={50} color="Dark" />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveClass('bg-foreground-normal');
    expect(fill).not.toHaveClass('bg-foreground-primary');
  });

  it('className prop으로 전달한 커스텀 클래스가 트랙 클래스와 병합된다', () => {
    const { container } = render(
      <MiniBar value={50} className="custom-class" />
    );
    const track = container.firstElementChild as HTMLElement;

    expect(track).toHaveClass('custom-class');
    expect(track).toHaveClass('bg-background-secondary');
  });
});
