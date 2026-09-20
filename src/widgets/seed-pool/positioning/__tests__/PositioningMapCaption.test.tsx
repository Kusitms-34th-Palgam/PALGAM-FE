import { render, screen } from '@testing-library/react';
import { PositioningMapCaption } from '@/widgets/seed-pool/positioning/PositioningMapCaption';

describe('PositioningMapCaption', () => {
  const caption = /위치는 선택한 신호들 간의 상대적 비교 결과입니다/;

  it('position에 따라 상단/하단에 위치한다', () => {
    const { rerender } = render(<PositioningMapCaption position="bottom" />);
    expect(screen.getByText(caption).parentElement).toHaveClass('bottom-4');

    rerender(<PositioningMapCaption position="top" />);
    expect(screen.getByText(caption).parentElement).toHaveClass('top-4');
  });

  it('블록 위에 보이도록 z-10을 가진다', () => {
    render(<PositioningMapCaption position="top" />);
    expect(screen.getByText(caption).parentElement).toHaveClass('z-10');
  });
});
