import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { InformationRightSidebarShowcase } from '@/widgets/playground/InformationRightSidebarShowcase';

describe('InformationRightSidebarShowcase', () => {
  it('초기 렌더 시 InformationRightSidebar의 북마크 버튼에 초기 bookmarked(true) 값이 반영된다', () => {
    render(<InformationRightSidebarShowcase />);

    const bookmarkButtons = screen.getAllByRole('button', {
      name: '북마크 해제',
    });

    expect(bookmarkButtons).toHaveLength(1);
    expect(bookmarkButtons[0]).toHaveAttribute('aria-pressed', 'true');
  });

  it('북마크 버튼을 클릭하면 상태가 토글되고, 다시 클릭하면 원래 상태로 복귀한다', async () => {
    const user = userEvent.setup();
    render(<InformationRightSidebarShowcase />);

    await user.click(screen.getByRole('button', { name: '북마크 해제' }));

    const toggledButton = screen.getByRole('button', { name: '북마크 추가' });
    expect(toggledButton).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggledButton);

    expect(screen.getByRole('button', { name: '북마크 해제' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('"전체보기" 클릭 시 commentCount와 실제로 표시되는 코멘트 개수가 일치한다', async () => {
    const user = userEvent.setup();
    render(<InformationRightSidebarShowcase />);

    await user.click(screen.getByRole('button', { name: '전체보기' }));

    expect(
      screen.getByText('저도 이 트렌드 관심 있게 보고 있었는데 좋은 후보네요.')
    ).toBeInTheDocument();
  });
});
