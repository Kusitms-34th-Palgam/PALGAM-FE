import { render, screen } from '@testing-library/react';
import { SeedPoolPage } from '@/widgets/seed-pool/SeedPoolPage';

describe('SeedPoolPage', () => {
  it('라벨을 렌더한다', () => {
    render(<SeedPoolPage />);

    expect(screen.getByText('Seed Pool')).toBeInTheDocument();
  });
});
