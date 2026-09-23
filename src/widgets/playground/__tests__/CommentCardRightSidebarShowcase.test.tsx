import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CommentCardRightSidebarShowcase } from '@/widgets/playground/CommentCardRightSidebarShowcase';

describe('CommentCardRightSidebarShowcase', () => {
  it('trendMap·list 뷰 양쪽에 같은 샘플 코멘트 내용이 렌더된다', () => {
    render(<CommentCardRightSidebarShowcase />);

    expect(screen.getAllByText('내가 쓴 댓글입니다.')).toHaveLength(2);
  });

  it('블록 링크를 클릭하면 onLinkClick(alert)이 호출된다', async () => {
    const user = userEvent.setup();
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    render(<CommentCardRightSidebarShowcase />);

    await user.click(screen.getAllByRole('link', { name: /시그널 보기/ })[0]);

    expect(alertSpy).toHaveBeenCalledWith('블록 상세로 이동');
  });
});
