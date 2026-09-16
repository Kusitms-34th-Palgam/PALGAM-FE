import { render } from '@testing-library/react';
import { CategoryHeatmapSkeleton } from '@/widgets/home/skeleton/CategoryHeatmapSkeleton';

describe('CategoryHeatmapSkeleton', () => {
  it('ShimmerBar가 제목/설명 2개 + 히트맵 셀 30개, 총 32개 렌더된다', () => {
    const { container } = render(<CategoryHeatmapSkeleton />);
    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(32);
  });

  it('히트맵 셀 그리드 컨테이너가 grid-cols-6 클래스를 갖는다', () => {
    const { container } = render(<CategoryHeatmapSkeleton />);
    expect(container.querySelector('.grid-cols-6')).toBeInTheDocument();
  });

  it('className 미전달 시 최상위 컨테이너가 기본 클래스를 유지한다', () => {
    const { container } = render(<CategoryHeatmapSkeleton />);
    expect(container.firstChild).toHaveClass('rounded-[14px]');
  });

  it('className prop이 최상위 컨테이너에 기존 클래스와 함께 병합된다', () => {
    const { container } = render(
      <CategoryHeatmapSkeleton className="custom-class" />
    );
    expect(container.firstChild).toHaveClass('custom-class', 'rounded-[14px]');
  });
});
