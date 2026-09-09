import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { PositioningMapShowcase } from '@/widgets/playground/PositioningMapShowcase';

describe('PositioningMapShowcase', () => {
  it('두 개의 포지셔닝 맵 카드가 모두 렌더된다', () => {
    render(<PositioningMapShowcase />);

    expect(screen.getAllByText('09051230 포지셔닝 맵')).toHaveLength(2);
  });

  it('selected 카드에는 열람중 라벨이 표시된다', () => {
    render(<PositioningMapShowcase />);

    expect(screen.getByText('열람중')).toBeInTheDocument();
  });

  it('기본(비선택) 카드에는 열람중 라벨이 없다', () => {
    render(<PositioningMapShowcase />);

    expect(screen.getAllByText('열람중')).toHaveLength(1);
  });

  it('자세히 버튼 클릭 시 onDetailClick이 연결되어 alert가 호출된다', async () => {
    const user = userEvent.setup();
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<PositioningMapShowcase />);

    await user.click(screen.getAllByRole('button', { name: '자세히' })[0]);

    expect(alertSpy).toHaveBeenCalledWith('자세히 클릭');
  });
});
