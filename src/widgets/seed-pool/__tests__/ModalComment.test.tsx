import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ModalComment } from '@/widgets/seed-pool/ModalComment';

describe('ModalComment', () => {
  it('기본 props로 렌더 시 "코멘트 {commentCount}개"가 표시된다', () => {
    render(<ModalComment commentCount={5} comments={[]} />);

    expect(screen.getByText('코멘트')).toBeInTheDocument();
    expect(screen.getByText('5개')).toBeInTheDocument();
  });

  it('commentCount가 0이면 "0개"로 렌더된다', () => {
    render(<ModalComment commentCount={0} comments={[]} />);

    expect(screen.getByText('0개')).toBeInTheDocument();
  });

  it('hasNewComment 미지정(기본값 false)이면 BadgeDot이 렌더되지 않는다', () => {
    const { container } = render(
      <ModalComment commentCount={1} comments={[]} />
    );

    expect(container.querySelector('.size-1\\.5')).not.toBeInTheDocument();
  });

  it('hasNewComment가 true이면 BadgeDot이 렌더된다', () => {
    const { container } = render(
      <ModalComment commentCount={1} comments={[]} hasNewComment />
    );

    expect(container.querySelector('.size-1\\.5')).toBeInTheDocument();
  });

  it('comments가 빈 배열이면 댓글 카드가 하나도 렌더되지 않는다', () => {
    render(<ModalComment commentCount={0} comments={[]} />);

    expect(screen.queryByText('김철수')).not.toBeInTheDocument();
  });

  it('comments가 여러 개면 각각 CommentCard로 렌더된다', () => {
    render(
      <ModalComment
        commentCount={2}
        comments={[
          {
            id: '1',
            name: '김철수',
            date: '2024.01.01',
            content: '첫 댓글',
            isMine: false,
          },
          {
            id: '2',
            name: '이영희',
            date: '2024.01.02',
            content: '두 번째 댓글',
            isMine: false,
          },
        ]}
      />
    );

    expect(screen.getByText('김철수')).toBeInTheDocument();
    expect(screen.getByText('첫 댓글')).toBeInTheDocument();
    expect(screen.getByText('이영희')).toBeInTheDocument();
    expect(screen.getByText('두 번째 댓글')).toBeInTheDocument();
  });

  it('comment 항목의 isMine=true가 CommentCard에 전달되어 삭제 버튼이 렌더된다', () => {
    render(
      <ModalComment
        commentCount={1}
        comments={[
          {
            id: '1',
            name: '김철수',
            date: '2024.01.01',
            content: '내 댓글',
            isMine: true,
          },
        ]}
      />
    );

    expect(
      screen.getByRole('button', { name: '댓글 삭제' })
    ).toBeInTheDocument();
  });

  it('comment 항목의 isUnread=true가 CommentCard에 전달되어 안읽음 BadgeDot이 렌더된다', () => {
    const { container } = render(
      <ModalComment
        commentCount={1}
        comments={[
          {
            id: '1',
            name: '김철수',
            date: '2024.01.01',
            content: '안읽은 댓글',
            isMine: false,
            isUnread: true,
          },
        ]}
      />
    );

    expect(container.querySelector('.size-1\\.5')).toBeInTheDocument();
  });

  it('comment 항목의 url, linkText가 CommentCard에 전달되어 링크가 렌더된다', () => {
    render(
      <ModalComment
        commentCount={1}
        comments={[
          {
            id: '1',
            name: '김철수',
            date: '2024.01.01',
            content: '링크 댓글',
            isMine: false,
            url: 'https://example.com',
            linkText: '원본 보기',
          },
        ]}
      />
    );

    expect(screen.getByRole('link', { name: /원본 보기/ })).toHaveAttribute(
      'href',
      'https://example.com'
    );
  });

  it('value가 CommentField의 textarea 값으로 표시된다', () => {
    render(
      <ModalComment commentCount={0} comments={[]} value="좋은 아이디어네요" />
    );

    expect(screen.getByRole('textbox')).toHaveValue('좋은 아이디어네요');
  });

  it('사용자가 입력하면 onChange가 문자열 값으로 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(
      <ModalComment
        commentCount={0}
        comments={[]}
        value=""
        onChange={handleChange}
      />
    );

    await user.type(screen.getByRole('textbox'), 'a');

    expect(handleChange).toHaveBeenCalledWith('a');
  });

  it('전송 버튼 클릭 시 onSubmit이 호출된다', async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();
    render(
      <ModalComment commentCount={0} comments={[]} onSubmit={handleSubmit} />
    );

    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });

  it('className prop이 최상위 dialog 요소에 병합된다', () => {
    render(
      <ModalComment commentCount={0} comments={[]} className="custom-class" />
    );

    expect(screen.getByRole('dialog')).toHaveClass('custom-class');
  });
});
