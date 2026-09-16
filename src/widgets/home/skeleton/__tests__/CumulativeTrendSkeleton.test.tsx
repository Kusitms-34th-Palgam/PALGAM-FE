import { render } from '@testing-library/react';
import { CumulativeTrendSkeleton } from '@/widgets/home/skeleton/CumulativeTrendSkeleton';

describe('CumulativeTrendSkeleton', () => {
  it('ShimmerBar가 헤더 4개 + 차트 플롯 1개 + 라벨 4개, 총 9개 렌더된다', () => {
    const { container } = render(<CumulativeTrendSkeleton />);
    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(9);
  });

  it('x축 라벨 shimmer가 4개 렌더된다', () => {
    const { container } = render(<CumulativeTrendSkeleton />);
    const labelRow = container.querySelector('.justify-between.mt-3');
    expect(
      labelRow?.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(4);
  });

  it('className 미전달 시 최상위 컨테이너가 기본 클래스를 유지한다', () => {
    const { container } = render(<CumulativeTrendSkeleton />);
    expect(container.firstChild).toHaveClass('rounded-[14px]');
  });

  it('className prop이 최상위 컨테이너에 기존 클래스와 함께 병합된다', () => {
    const { container } = render(
      <CumulativeTrendSkeleton className="custom-class" />
    );
    expect(container.firstChild).toHaveClass('custom-class', 'rounded-[14px]');
  });
});
