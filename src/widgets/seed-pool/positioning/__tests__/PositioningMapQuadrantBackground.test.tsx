import { render, screen } from '@testing-library/react';
import { PositioningMapQuadrantBackground } from '@/widgets/seed-pool/positioning/PositioningMapQuadrantBackground';

describe('PositioningMapQuadrantBackground', () => {
  it('축 라벨(시장성/LG 기회도)이 렌더된다', () => {
    render(<PositioningMapQuadrantBackground />);

    expect(screen.getByText('시장성')).toBeInTheDocument();
    expect(screen.getByText('LG 기회도')).toBeInTheDocument();
  });

  it.each([
    [
      'top-left',
      { top: '-1000px', left: '-1000px', right: '50%', bottom: '50%' },
    ],
    [
      'top-right',
      { top: '-1000px', right: '-1000px', left: '50%', bottom: '50%' },
    ],
    [
      'bottom-left',
      { bottom: '-1000px', left: '-1000px', right: '50%', top: '50%' },
    ],
    [
      'bottom-right',
      { bottom: '-1000px', right: '-1000px', left: '50%', top: '50%' },
    ],
  ] as const)(
    'highlightedQuadrant=%s면 축 범위 끝까지 해당 사분면에 강조색이 칠해진다',
    (quadrant, style) => {
      render(
        <PositioningMapQuadrantBackground highlightedQuadrant={quadrant} />
      );

      const highlight = screen.getByTestId('highlighted-quadrant');
      expect(highlight).toHaveClass(
        'bg-background-tetiary-darker',
        'opacity-42'
      );
      expect(highlight).toHaveStyle(style);
    }
  );

  it('highlightedQuadrant가 없으면 강조 영역이 없다', () => {
    render(<PositioningMapQuadrantBackground />);

    expect(screen.queryByTestId('highlighted-quadrant')).toBeNull();
  });
});
