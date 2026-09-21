import { render } from '@testing-library/react';
import { MegatrendListSkeleton } from '@/widgets/seed-pool/skeleton/MegatrendListSkeleton';

describe('MegatrendListSkeleton', () => {
  it('스켈레톤 행 8개가 렌더되고 스크린리더에는 숨겨진다', () => {
    const { container } = render(<MegatrendListSkeleton />);

    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(8);
  });

  it('행마다 ShimmerBar가 2개씩 총 16개 렌더된다', () => {
    const { container } = render(<MegatrendListSkeleton />);

    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(16);
  });
});
