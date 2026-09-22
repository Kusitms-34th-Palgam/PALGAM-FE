import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { CommentCardRightSidebar } from '@/widgets/seed-pool/CommentCardRightSidebar';
import type { CommentItem } from '@/widgets/seed-pool/ModalComment';

const defaultComments: CommentItem[] = [
  {
    id: '1',
    name: '김철수',
    date: '2024.01.01',
    content: '좋은 정보네요',
    isMine: false,
  },
  {
    id: '2',
    name: '이영희',
    date: '2024.01.02',
    content: '동의합니다',
    isMine: true,
  },
];

describe('CommentCardRightSidebar', () => {
  it('기본 props로 렌더 시 각 댓글의 name과 content가 화면에 표시된다', () => {
    render(
      <CommentCardRightSidebar viewType="list" comments={defaultComments} />
    );

    expect(screen.getByText('김철수')).toBeInTheDocument();
    expect(screen.getByText('좋은 정보네요')).toBeInTheDocument();
    expect(screen.getByText('이영희')).toBeInTheDocument();
    expect(screen.getByText('동의합니다')).toBeInTheDocument();
  });

  it('comments 배열 길이가 헤더에 "n개" 형식으로 표시된다', () => {
    render(
      <CommentCardRightSidebar viewType="list" comments={defaultComments} />
    );

    expect(screen.getByText('2개')).toBeInTheDocument();
  });

  it('comments가 빈 배열이면 헤더에 "0개"가 표시되고 댓글 카드가 렌더되지 않는다', () => {
    render(<CommentCardRightSidebar viewType="list" comments={[]} />);

    expect(screen.getByText('0개')).toBeInTheDocument();
    expect(screen.queryByText('김철수')).not.toBeInTheDocument();
  });

  it('viewType="trendMap"이면 루트 요소에 max-h-[952px], rounded-lg 클래스가 적용된다', () => {
    const { container } = render(
      <CommentCardRightSidebar viewType="trendMap" comments={defaultComments} />
    );

    expect(container.firstChild).toHaveClass('max-h-[952px]', 'rounded-lg');
  });

  it('viewType="list"이면 루트 요소에 h-full 클래스가 적용되고 max-h-[952px]는 적용되지 않는다', () => {
    const { container } = render(
      <CommentCardRightSidebar viewType="list" comments={defaultComments} />
    );

    expect(container.firstChild).toHaveClass('h-full');
    expect(container.firstChild).not.toHaveClass('max-h-[952px]');
  });

  it('viewType="trendMap"이면 하단 안내 문구가 렌더된다', () => {
    render(
      <CommentCardRightSidebar viewType="trendMap" comments={defaultComments} />
    );

    expect(screen.getByText('빈 화면을 누르면 닫힙니다')).toBeInTheDocument();
  });

  it('viewType="list"이면 하단 안내 문구가 렌더되지 않는다', () => {
    render(
      <CommentCardRightSidebar viewType="list" comments={defaultComments} />
    );

    expect(
      screen.queryByText('빈 화면을 누르면 닫힙니다')
    ).not.toBeInTheDocument();
  });

  it('닫기 버튼을 클릭하면 onClose가 호출된다', async () => {
    const onClose = vi.fn();
    render(
      <CommentCardRightSidebar
        viewType="list"
        comments={defaultComments}
        onClose={onClose}
      />
    );

    await userEvent.click(screen.getByRole('button', { name: '닫기' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <CommentCardRightSidebar
        viewType="list"
        comments={defaultComments}
        className="custom-class"
      />
    );

    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('flex');
  });
});
