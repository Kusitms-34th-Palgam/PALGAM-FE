import { render } from '@testing-library/react';
import { ComponentListSkeleton } from '@/widgets/seed-pool/skeleton/ComponentListSkeleton';

describe('ComponentListSkeleton', () => {
  it('스켈레톤 행 8개가 렌더되고 스크린리더에는 숨겨진다', () => {
    const { container } = render(<ComponentListSkeleton />);

    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(8);
  });

  it('행마다 ShimmerBar가 5개씩 총 40개 렌더된다', () => {
    const { container } = render(<ComponentListSkeleton />);

    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(40);
  });
});
