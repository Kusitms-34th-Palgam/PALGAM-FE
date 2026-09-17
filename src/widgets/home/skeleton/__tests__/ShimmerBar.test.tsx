import { render } from '@testing-library/react';
import { ShimmerBar } from '@/widgets/home/skeleton/ShimmerBar';

describe('ShimmerBar', () => {
  it('className 없이 렌더하면 기본 클래스만 적용된다', () => {
    const { container } = render(<ShimmerBar />);
    const bar = container.firstChild as HTMLElement;

    expect(bar).toHaveClass(
      'bg-background-secondary-darker',
      'relative',
      'overflow-hidden',
      'rounded-full'
    );
  });

  it('className 전달 시 기본 클래스와 충돌 없이 병합된다', () => {
    const { container } = render(<ShimmerBar className="h-5 w-4" />);
    const bar = container.firstChild as HTMLElement;

    expect(bar).toHaveClass(
      'h-5',
      'w-4',
      'bg-background-secondary-darker',
      'rounded-full'
    );
  });

  it('className으로 전달한 클래스가 충돌하는 기본 클래스를 대체한다', () => {
    const { container } = render(<ShimmerBar className="rounded-md" />);
    const bar = container.firstChild as HTMLElement;

    expect(bar).toHaveClass('rounded-md');
    expect(bar).not.toHaveClass('rounded-full');
  });

  it('shimmer 오버레이 요소가 항상 함께 렌더된다', () => {
    const { container } = render(<ShimmerBar />);
    const overlay = container.querySelector(
      '.animate-\\[skeleton-shimmer_1\\.5s_ease-in-out_infinite\\]'
    );

    expect(overlay).toBeInTheDocument();
  });
});
