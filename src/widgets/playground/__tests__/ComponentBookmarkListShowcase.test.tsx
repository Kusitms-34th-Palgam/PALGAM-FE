import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ComponentBookmarkListShowcase } from '@/widgets/playground/ComponentBookmarkListShowcase';

describe('ComponentBookmarkListShowcase', () => {
  it('북마크 아이콘 버튼을 클릭하면 해당 아이템만 북마크가 해제되고 다른 아이템은 영향받지 않는다', async () => {
    const user = userEvent.setup();
    render(<ComponentBookmarkListShowcase />);

    const bookmarkedButtons = screen.getAllByRole('button', {
      name: '북마크 해제',
    });
    expect(bookmarkedButtons).toHaveLength(2);

    await user.click(bookmarkedButtons[0]);

    expect(screen.getAllByRole('button', { name: '북마크 추가' })).toHaveLength(
      1
    );
    expect(screen.getAllByRole('button', { name: '북마크 해제' })).toHaveLength(
      1
    );
  });

  it('해제한 북마크 아이콘을 다시 클릭하면 재북마크되어 원래 상태로 돌아온다', async () => {
    const user = userEvent.setup();
    render(<ComponentBookmarkListShowcase />);

    const toggleButton = screen.getAllByRole('button', {
      name: '북마크 해제',
    })[0];

    await user.click(toggleButton);
    expect(
      screen.getByRole('button', { name: '북마크 추가' })
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '북마크 추가' }));

    expect(screen.getAllByRole('button', { name: '북마크 해제' })).toHaveLength(
      2
    );
  });
});
