import { render } from '@testing-library/react';
import { SeedWatchListSkeleton } from '@/widgets/home/skeleton/SeedWatchListSkeleton';

describe('SeedWatchListSkeleton', () => {
  it('스켈레톤 행 4개가 렌더된다', () => {
    const { container } = render(<SeedWatchListSkeleton />);

    expect(container.querySelectorAll('.p-3\\.5')).toHaveLength(4);
  });

  it('ShimmerBar가 헤더 2개 + 행마다 5개씩 20개, 총 22개 렌더된다', () => {
    const { container } = render(<SeedWatchListSkeleton />);

    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(22);
  });
});
