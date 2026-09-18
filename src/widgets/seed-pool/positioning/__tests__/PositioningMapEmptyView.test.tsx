import { render, screen } from '@testing-library/react';
import { PositioningMapEmptyView } from '@/widgets/seed-pool/positioning/PositioningMapEmptyView';

describe('PositioningMapEmptyView', () => {
  it('축 라벨(시장성/LG 기회도)이 렌더된다', () => {
    render(<PositioningMapEmptyView />);

    expect(screen.getByText('시장성')).toBeInTheDocument();
    expect(screen.getByText('LG 기회도')).toBeInTheDocument();
  });

  it('하단 안내 문구가 렌더된다', () => {
    render(<PositioningMapEmptyView />);

    expect(
      screen.getByText(
        '위치는 선택한 신호들 간의 상대적 비교 결과입니다 | 색상은 공식 LG 연관성 분류를 따름'
      )
    ).toBeInTheDocument();
  });

  it('className prop 전달 시 루트 요소에 반영된다', () => {
    const { container } = render(
      <PositioningMapEmptyView className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });
});
