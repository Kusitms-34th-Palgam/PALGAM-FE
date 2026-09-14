import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { BottomBarShowcase } from '@/widgets/playground/BottomBarShowcase';

const SIMULATE_CLICK_BUTTON_NAME = '버블 클릭 시뮬레이션 (+1)';
const CLEAR_SELECTION_BUTTON_NAME = '선택 초기화';

describe('BottomBarShowcase', () => {
  it('초기 렌더 시 viewType: trendMap · selectedCount: 0 · currentPage: 1이 표시된다', () => {
    render(<BottomBarShowcase />);

    expect(
      screen.getByText('viewType: trendMap · selectedCount: 0 · currentPage: 1')
    ).toBeInTheDocument();
  });

  it('버블 클릭 시뮬레이션 (+1) 버튼을 클릭하면 selectedCount가 1 증가한다', async () => {
    const user = userEvent.setup();
    render(<BottomBarShowcase />);

    await user.click(
      screen.getByRole('button', { name: SIMULATE_CLICK_BUTTON_NAME })
    );

    expect(screen.getByText(/selectedCount: 1/)).toBeInTheDocument();
  });

  it('selectedCount가 10일 때 더 클릭해도 10을 초과하지 않는다', async () => {
    const user = userEvent.setup();
    render(<BottomBarShowcase />);

    const simulateButton = screen.getByRole('button', {
      name: SIMULATE_CLICK_BUTTON_NAME,
    });
    for (let i = 0; i < 11; i++) {
      await user.click(simulateButton);
    }

    expect(screen.getByText(/selectedCount: 10/)).toBeInTheDocument();
  });

  it('선택 초기화 버튼을 클릭하면 selectedCount가 0으로 리셋된다', async () => {
    const user = userEvent.setup();
    render(<BottomBarShowcase />);

    const simulateButton = screen.getByRole('button', {
      name: SIMULATE_CLICK_BUTTON_NAME,
    });
    await user.click(simulateButton);
    await user.click(simulateButton);
    await user.click(
      screen.getByRole('button', { name: CLEAR_SELECTION_BUTTON_NAME })
    );

    expect(screen.getByText(/selectedCount: 0/)).toBeInTheDocument();
  });

  it('BottomBar의 리스트 세그먼트를 클릭하면 onViewTypeChange가 연결되어 viewType 표시가 list로 바뀐다', async () => {
    const user = userEvent.setup();
    render(<BottomBarShowcase />);

    await user.click(screen.getByRole('button', { name: /리스트/ }));

    expect(screen.getByText(/viewType: list/)).toBeInTheDocument();
  });
});
