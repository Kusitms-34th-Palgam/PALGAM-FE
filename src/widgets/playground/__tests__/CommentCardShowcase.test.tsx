import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CommentCardShowcase } from '@/widgets/playground/CommentCardShowcase';

describe('CommentCardShowcase', () => {
  it('isMine=true인 카드의 "댓글 삭제" 버튼을 클릭하면 onDeleteClick으로 전달된 alert가 호출된다', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<CommentCardShowcase />);

    await user.click(screen.getByRole('button', { name: '댓글 삭제' }));

    expect(alertSpy).toHaveBeenCalledWith('삭제 클릭');
  });

  it('isMine=false인 카드는 삭제 버튼이 없고, onLinkClick/linkText prop이 반영되어 링크 클릭 시 호출된다', async () => {
    const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});
    const user = userEvent.setup();
    render(<CommentCardShowcase />);

    expect(screen.getAllByRole('button', { name: '댓글 삭제' })).toHaveLength(
      1
    );
    await user.click(screen.getByRole('link', { name: '관련 시그널 보기' }));

    expect(alertSpy).toHaveBeenCalledWith('블록 상세로 이동');
  });
});
