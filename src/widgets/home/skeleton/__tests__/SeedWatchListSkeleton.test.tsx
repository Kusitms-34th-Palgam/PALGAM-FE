import { render } from '@testing-library/react';
import { SeedWatchListSkeleton } from '@/widgets/home/skeleton/SeedWatchListSkeleton';

describe('SeedWatchListSkeleton', () => {
  it('스켈레톤 행 4개가 렌더된다', () => {
    const { container } = render(<SeedWatchListSkeleton />);

    expect(container.querySelectorAll('.p-3')).toHaveLength(4);
  });

  it('행마다 ShimmerBar 5개씩 총 20개가 렌더된다', () => {
    const { container } = render(<SeedWatchListSkeleton />);

    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(20);
  });
});
