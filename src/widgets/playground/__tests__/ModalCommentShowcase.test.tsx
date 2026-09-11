import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ModalCommentShowcase } from '@/widgets/playground/ModalCommentShowcase';

describe('ModalCommentShowcase', () => {
  it('초기 렌더링 시 hasNewComment=true라 BadgeDot이 표시되고 토글 버튼 텍스트가 "BadgeDot 토글 (표시)"이다', () => {
    const { container } = render(<ModalCommentShowcase />);

    expect(container.querySelector('span.rounded-full')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'BadgeDot 토글 (표시)' })
    ).toBeInTheDocument();
  });

  it('토글 버튼을 클릭하면 BadgeDot이 사라지고, 다시 클릭하면 재표시된다', async () => {
    const user = userEvent.setup();
    const { container } = render(<ModalCommentShowcase />);
    const toggleButton = screen.getByRole('button', {
      name: /BadgeDot 토글/,
    });

    await user.click(toggleButton);
    expect(
      container.querySelector('span.rounded-full')
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'BadgeDot 토글 (숨김)' })
    ).toBeInTheDocument();

    await user.click(toggleButton);
    expect(container.querySelector('span.rounded-full')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'BadgeDot 토글 (표시)' })
    ).toBeInTheDocument();
  });
});
