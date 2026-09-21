import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { PositioningMapLeftSidebarShowcase } from '@/widgets/playground/PositioningMapLeftSidebarShowcase';

describe('PositioningMapLeftSidebarShowcase', () => {
  it('첫 번째 패널은 데모 데이터를 받지 않아 빈 상태 안내 문구가 노출된다', () => {
    render(<PositioningMapLeftSidebarShowcase />);

    expect(screen.getByText('블록을 선택해 주세요.')).toBeInTheDocument();
  });

  it('두 번째 패널에는 SELECTED_BLOCKS 데모 데이터가 실제로 전달된다', () => {
    render(<PositioningMapLeftSidebarShowcase />);

    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('부품솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('지능형 교통 시스템')).toBeInTheDocument();
  });

  it('두 번째 패널에서 "최근 본" 칩 클릭 시 RECENT_BLOCKS 데모 데이터가 렌더된다', async () => {
    const user = userEvent.setup();
    render(<PositioningMapLeftSidebarShowcase />);

    const recentChips = screen.getAllByRole('button', { name: '최근 본' });
    await user.click(recentChips[1]);

    expect(screen.getByText('스마트 냉장고')).toBeInTheDocument();
  });
});
