import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { BookmarkRightSidebar } from '@/widgets/seed-pool/BookmarkRightSidebar';
import type { BusinessDivision } from '@/types/businessDivision';

const defaultProperty: BusinessDivision = 'KITCHEN_SOLUTION';

function createBookmark(id: string, title: string) {
  return {
    id,
    businessDivision: defaultProperty,
    title,
    hashtags: ['가전'],
    badgeText: '연결 가능',
    technology: 'AI 비전 센서',
    product: '냉장고',
  };
}

describe('BookmarkRightSidebar', () => {
  it('viewType 기본값(trendMap)으로 렌더 시 북마크 타이틀과 개수가 표시된다', () => {
    render(
      <BookmarkRightSidebar
        bookmarks={[createBookmark('1', '스마트 냉장고 트렌드')]}
      />
    );

    expect(screen.getByText('북마크')).toBeInTheDocument();
    expect(screen.getByText('1개')).toBeInTheDocument();
  });

  it('count가 주어지면 bookmarks 길이 대신 count가 개수로 표시된다', () => {
    render(
      <BookmarkRightSidebar
        bookmarks={[createBookmark('1', '스마트 냉장고 트렌드')]}
        count={2938}
      />
    );

    expect(screen.getByText('2938개')).toBeInTheDocument();
    expect(screen.queryByText('1개')).not.toBeInTheDocument();
  });

  it('bookmarks가 빈 배열이면 0개가 표시되고 목록 항목이 렌더되지 않는다', () => {
    render(<BookmarkRightSidebar bookmarks={[]} />);

    expect(screen.getByText('0개')).toBeInTheDocument();
    expect(screen.queryByText('LG Connection')).not.toBeInTheDocument();
  });

  it('bookmarks가 여러 개면 개수만큼 각 항목의 title이 모두 렌더된다', () => {
    render(
      <BookmarkRightSidebar
        bookmarks={[
          createBookmark('1', '스마트 냉장고 트렌드'),
          createBookmark('2', 'AI 세탁기 트렌드'),
        ]}
      />
    );

    expect(screen.getByText('2개')).toBeInTheDocument();
    expect(screen.getByText('스마트 냉장고 트렌드')).toBeInTheDocument();
    expect(screen.getByText('AI 세탁기 트렌드')).toBeInTheDocument();
  });

  it('viewType이 trendMap이면 컨테이너에 max-h-[952px], rounded-lg, justify-center 클래스가 적용된다', () => {
    const { container } = render(
      <BookmarkRightSidebar viewType="trendMap" bookmarks={[]} />
    );

    expect(container.firstChild).toHaveClass(
      'max-h-[952px]',
      'rounded-lg',
      'justify-center'
    );
  });

  it('viewType이 list이면 컨테이너에 h-full 클래스가 적용된다', () => {
    const { container } = render(
      <BookmarkRightSidebar viewType="list" bookmarks={[]} />
    );

    expect(container.firstChild).toHaveClass('h-full');
  });

  it('viewType이 trendMap이면 검색창이 힌트 텍스트와 함께 렌더된다', () => {
    render(<BookmarkRightSidebar viewType="trendMap" bookmarks={[]} />);

    expect(screen.getByPlaceholderText('북마크 검색')).toBeInTheDocument();
    expect(screen.getByText('빈 화면을 누르면 닫힙니다')).toBeInTheDocument();
  });

  it('viewType이 list이면 검색창은 렌더되지만 힌트 텍스트는 렌더되지 않는다', () => {
    render(<BookmarkRightSidebar viewType="list" bookmarks={[]} />);

    expect(screen.getByPlaceholderText('북마크 검색')).toBeInTheDocument();
    expect(
      screen.queryByText('빈 화면을 누르면 닫힙니다')
    ).not.toBeInTheDocument();
  });

  it('searchValue prop 값이 검색 input에 표시된다', () => {
    render(
      <BookmarkRightSidebar
        viewType="list"
        bookmarks={[]}
        searchValue="냉장고"
      />
    );

    expect(screen.getByPlaceholderText('북마크 검색')).toHaveValue('냉장고');
  });

  it('검색창에 타이핑하면 onSearchChange가 입력값과 함께 호출된다', async () => {
    const user = userEvent.setup();
    const handleSearchChange = vi.fn();
    render(
      <BookmarkRightSidebar
        viewType="list"
        bookmarks={[]}
        onSearchChange={handleSearchChange}
      />
    );

    await user.type(screen.getByPlaceholderText('북마크 검색'), 'a');

    expect(handleSearchChange).toHaveBeenCalledWith('a');
  });

  it.each(['trendMap', 'list'] as const)(
    '%s에서 닫기 버튼을 누르면 onClose가 호출된다',
    async (viewType) => {
      const user = userEvent.setup();
      const handleClose = vi.fn();
      render(
        <BookmarkRightSidebar
          viewType={viewType}
          bookmarks={[]}
          onClose={handleClose}
        />
      );

      await user.click(screen.getByRole('button', { name: '닫기' }));

      expect(handleClose).toHaveBeenCalledTimes(1);
    }
  );
});
