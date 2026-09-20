import { render, screen } from '@testing-library/react';
import { PositioningMapQuadrantBackground } from '@/widgets/seed-pool/positioning/PositioningMapQuadrantBackground';

describe('PositioningMapQuadrantBackground', () => {
  it('축 라벨(시장성/LG 기회도)이 렌더된다', () => {
    render(<PositioningMapQuadrantBackground />);

    expect(screen.getByText('시장성')).toBeInTheDocument();
    expect(screen.getByText('LG 기회도')).toBeInTheDocument();
  });
});
