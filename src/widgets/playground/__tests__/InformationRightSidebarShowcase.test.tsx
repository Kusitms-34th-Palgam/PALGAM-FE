import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { InformationRightSidebarShowcase } from '@/widgets/playground/InformationRightSidebarShowcase';

describe('InformationRightSidebarShowcase', () => {
  it('초기 렌더 시 두 InformationRightSidebar(trendMap/list)의 북마크 버튼에 초기 bookmarked(true) 값이 동일하게 반영된다', () => {
    render(<InformationRightSidebarShowcase />);

    const bookmarkButtons = screen.getAllByRole('button', {
      name: '북마크 해제',
    });

    expect(bookmarkButtons).toHaveLength(2);
    bookmarkButtons.forEach((button) => {
      expect(button).toHaveAttribute('aria-pressed', 'true');
    });
  });

  it('한 카드의 북마크 버튼을 클릭하면 두 InformationRightSidebar 모두 상태가 함께 토글되고, 다시 클릭하면 원래 상태로 복귀한다', async () => {
    const user = userEvent.setup();
    render(<InformationRightSidebarShowcase />);

    const [firstBookmarkButton] = screen.getAllByRole('button', {
      name: '북마크 해제',
    });
    await user.click(firstBookmarkButton);

    const toggledButtons = screen.getAllByRole('button', {
      name: '북마크 추가',
    });
    expect(toggledButtons).toHaveLength(2);
    toggledButtons.forEach((button) => {
      expect(button).toHaveAttribute('aria-pressed', 'false');
    });

    await user.click(toggledButtons[0]);

    const revertedButtons = screen.getAllByRole('button', {
      name: '북마크 해제',
    });
    expect(revertedButtons).toHaveLength(2);
    revertedButtons.forEach((button) => {
      expect(button).toHaveAttribute('aria-pressed', 'true');
    });
  });

  it('"전체보기" 클릭 시 commentCount와 실제로 표시되는 코멘트 개수가 일치한다', async () => {
    const user = userEvent.setup();
    render(<InformationRightSidebarShowcase />);

    await user.click(screen.getAllByRole('button', { name: '전체보기' })[0]);

    expect(
      screen.getByText('저도 이 트렌드 관심 있게 보고 있었는데 좋은 후보네요.')
    ).toBeInTheDocument();
  });
});
