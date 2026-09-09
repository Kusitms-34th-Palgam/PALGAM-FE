import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CommentCard } from '@/widgets/seed-pool/CommentCard';

describe('CommentCard', () => {
  it('name, date, content가 기본 props로 그대로 렌더된다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="일반 댓글입니다"
        isMine={false}
      />
    );

    expect(screen.getByText('김철수')).toBeInTheDocument();
    expect(screen.getByText('2024.01.01')).toBeInTheDocument();
    expect(screen.getByText('일반 댓글입니다')).toBeInTheDocument();
  });

  it('avatar에 name의 첫 글자가 표시된다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
      />
    );

    expect(screen.getByText('김')).toBeInTheDocument();
  });

  it('name이 빈 문자열이면 avatar 이니셜이 빈 텍스트로 렌더된다', () => {
    const { container } = render(
      <CommentCard name="" date="2024.01.01" content="댓글" isMine={false} />
    );

    expect(container.querySelector('.size-8 span')).toHaveTextContent('');
  });

  it('content가 빈 문자열이어도 에러 없이 렌더된다', () => {
    render(
      <CommentCard name="김철수" date="2024.01.01" content="" isMine={false} />
    );

    expect(screen.getByText('김철수')).toBeInTheDocument();
  });

  it('content에 @멘션이 없으면 하이라이트 span 없이 그대로 렌더된다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="일반 댓글입니다"
        isMine={false}
      />
    );

    expect(screen.getByText('일반 댓글입니다')).toBeInTheDocument();
    expect(container.querySelector('.font-bold')).not.toBeInTheDocument();
  });

  it('content에 @멘션이 포함되면 해당 부분이 강조 처리되어 렌더된다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="@영희 안녕하세요"
        isMine={false}
      />
    );

    expect(screen.getByText('@영희')).toHaveClass('font-bold');
  });

  it('content에 @멘션이 여러 개 포함되면 모두 강조 처리된다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="@영희 안녕 @민수"
        isMine={false}
      />
    );

    expect(screen.getByText('@영희')).toHaveClass('font-bold');
    expect(screen.getByText('@민수')).toHaveClass('font-bold');
    expect(container.querySelectorAll('.font-bold')).toHaveLength(2);
  });

  it('isMine=true면 삭제 버튼이 렌더되고 BadgeDot은 렌더되지 않는다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine
        isUnread
      />
    );

    expect(
      screen.getByRole('button', { name: '댓글 삭제' })
    ).toBeInTheDocument();
    expect(container.querySelector('.size-1\\.5')).not.toBeInTheDocument();
  });

  it('isMine=false, isUnread=true면 BadgeDot이 렌더되고 삭제 버튼은 렌더되지 않는다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
        isUnread
      />
    );

    expect(container.querySelector('.size-1\\.5')).toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('isMine=false, isUnread=false(기본값)면 삭제 버튼도 BadgeDot도 렌더되지 않는다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
      />
    );

    expect(container.querySelector('.size-1\\.5')).not.toBeInTheDocument();
    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('isMine=true, isUnread=true여도 BadgeDot은 렌더되지 않고 삭제 버튼만 렌더된다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine
        isUnread
      />
    );

    expect(
      screen.getByRole('button', { name: '댓글 삭제' })
    ).toBeInTheDocument();
    expect(container.querySelector('.size-1\\.5')).not.toBeInTheDocument();
  });

  it('삭제 버튼 클릭 시 onDeleteClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleDeleteClick = vi.fn();
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine
        onDeleteClick={handleDeleteClick}
      />
    );

    await user.click(screen.getByRole('button', { name: '댓글 삭제' }));

    expect(handleDeleteClick).toHaveBeenCalledTimes(1);
  });

  it('isMine=true인데 onDeleteClick이 없으면 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(
      <CommentCard name="김철수" date="2024.01.01" content="댓글" isMine />
    );

    await user.click(screen.getByRole('button', { name: '댓글 삭제' }));

    expect(
      screen.getByRole('button', { name: '댓글 삭제' })
    ).toBeInTheDocument();
  });

  it('isMine=true면 avatar에 bg-red-400 클래스가 적용된다', () => {
    const { container } = render(
      <CommentCard name="김철수" date="2024.01.01" content="댓글" isMine />
    );

    expect(container.querySelector('.size-8')).toHaveClass('bg-red-400');
  });

  it('isMine=false면 avatar에 bg-background-normal-inverse 클래스가 적용된다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
      />
    );

    expect(container.querySelector('.size-8')).toHaveClass(
      'bg-background-normal-inverse'
    );
  });

  it('surface 미지정(기본값)이면 wrapper에 Card 스타일 클래스가 적용된다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
      />
    );

    expect(container.firstChild).toHaveClass(
      'bg-background-secondary',
      'rounded-lg'
    );
  });

  it('surface="Flat"이면 wrapper에 Flat 스타일 클래스가 적용된다', () => {
    const { container } = render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
        surface="Flat"
      />
    );

    expect(container.firstChild).toHaveClass(
      'bg-background-normal',
      'border-background-secondary',
      'border-b'
    );
  });

  it('url과 linkText가 모두 있으면 TextLink가 렌더된다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
        url="https://example.com"
        linkText="원본 보기"
      />
    );

    expect(screen.getByRole('link', { name: /원본 보기/ })).toHaveAttribute(
      'href',
      'https://example.com'
    );
  });

  it('url만 있고 linkText가 없으면 TextLink가 렌더되지 않는다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
        url="https://example.com"
      />
    );

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('linkText만 있고 url이 없으면 TextLink가 렌더되지 않는다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
        linkText="원본 보기"
      />
    );

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('url, linkText 둘 다 없으면 TextLink가 렌더되지 않는다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
      />
    );

    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(
      <CommentCard
        name="김철수"
        date="2024.01.01"
        content="댓글"
        isMine={false}
        className="custom-class"
      />
    );

    expect(
      screen.getByText('김철수').closest('div.custom-class')
    ).toBeInTheDocument();
  });
});
