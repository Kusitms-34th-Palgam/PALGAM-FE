import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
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
        '위치는 선택한 신호들의 상대적 비교 결과입니다 ㅣ 색상은 공식 LG 연관성 분류를 따름'
      )
    ).toBeInTheDocument();
  });

  it('내부에 SavedMapsEmptyState가 렌더되어 "블럭 선택하기" 버튼이 보인다', () => {
    render(<PositioningMapEmptyView />);

    expect(
      screen.getByText('우선 포지셔닝 맵을 선택해볼까요?')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '블럭 선택하기' })
    ).toBeInTheDocument();
  });

  it('"블럭 선택하기" 클릭 시 onStartSelecting이 호출된다', async () => {
    const user = userEvent.setup();
    const handleStartSelecting = vi.fn();
    render(<PositioningMapEmptyView onStartSelecting={handleStartSelecting} />);

    await user.click(screen.getByRole('button', { name: '블럭 선택하기' }));

    expect(handleStartSelecting).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 루트 요소에 반영된다', () => {
    const { container } = render(
      <PositioningMapEmptyView className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });
});
