import { render } from '@testing-library/react';
import { TopRankingSkeleton } from '@/widgets/home/skeleton/TopRankingSkeleton';

describe('TopRankingSkeleton', () => {
  it('스켈레톤 행이 8개 렌더된다', () => {
    const { container } = render(<TopRankingSkeleton />);
    expect(container.querySelectorAll('.py-2')).toHaveLength(8);
  });

  it('ShimmerBar가 헤더 3개 + 행 24개, 총 27개 렌더된다', () => {
    const { container } = render(<TopRankingSkeleton />);
    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(27);
  });

  it('className prop이 최상위 컨테이너에 기존 클래스와 함께 병합된다', () => {
    const { container } = render(
      <TopRankingSkeleton className="custom-class" />
    );
    expect(container.firstChild).toHaveClass('custom-class', 'rounded-[18px]');
  });
});
