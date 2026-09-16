import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { BookmarkRightSidebarShowcase } from '@/widgets/playground/BookmarkRightSidebarShowcase';

describe('BookmarkRightSidebarShowcase', () => {
  it('북마크 토글 버튼을 클릭하면 같은 아이템의 상태가 trendMap 뷰와 list 뷰 양쪽에 모두 반영된다', async () => {
    const user = userEvent.setup();
    render(<BookmarkRightSidebarShowcase />);

    const bookmarkedButtons = screen.getAllByRole('button', {
      name: '북마크 해제',
    });
    expect(bookmarkedButtons).toHaveLength(4);

    await user.click(bookmarkedButtons[0]);

    expect(screen.getAllByRole('button', { name: '북마크 추가' })).toHaveLength(
      2
    );
    expect(screen.getAllByRole('button', { name: '북마크 해제' })).toHaveLength(
      2
    );
  });

  it('한쪽 뷰의 북마크 검색 인풋에 값을 입력하면 다른 쪽 뷰의 검색 인풋에도 동일한 값이 표시된다', async () => {
    const user = userEvent.setup();
    render(<BookmarkRightSidebarShowcase />);

    const searchInputs = screen.getAllByPlaceholderText('북마크 검색');
    expect(searchInputs).toHaveLength(2);

    await user.type(searchInputs[0], '사료');

    expect(searchInputs[0]).toHaveValue('사료');
    expect(searchInputs[1]).toHaveValue('사료');
  });
});
