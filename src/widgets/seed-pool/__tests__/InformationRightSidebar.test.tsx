import { act, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { InformationRightSidebar } from '@/widgets/seed-pool/InformationRightSidebar';
import type { BusinessDivision } from '@/types/businessDivision';

const defaultProperty: BusinessDivision = 'KITCHEN_SOLUTION';

const defaultProps = {
  businessDivision: defaultProperty,
  title: '스마트 냉장고 트렌드',
  score: 87,
  repeatabilityScore: 90,
  growthScore: 85,
  sourceDiversityScore: 70,
  hashtags: ['가전', 'AI'],
  commentCount: 3,
  comments: [],
  connectionBadgeText: '연결 가능',
  technology: 'AI 비전 센서',
  product: '냉장고',
  whyTrending: ['1인 가구 증가', 'AI 신선도 관리 수요 증가'],
  competitorStartup: ['삼성전자', '스타트업 A'],
};

describe('InformationRightSidebar', () => {
  it('기본 props로 렌더 시 title, score, connectionBadgeText, technology, product가 화면에 표시된다', () => {
    render(<InformationRightSidebar {...defaultProps} />);

    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getAllByText('87점').length).toBeGreaterThan(0);
    expect(
      screen.getByText(defaultProps.connectionBadgeText)
    ).toBeInTheDocument();
    expect(screen.getByText(defaultProps.technology)).toBeInTheDocument();
    expect(screen.getByText(defaultProps.product)).toBeInTheDocument();
  });

  it('whyTrending 항목에 href가 있으면 링크로 렌더되고 target·rel이 적용된다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        whyTrending={[
          { text: '러닝 인구 증가', href: 'https://example.com/trend' },
        ]}
      />
    );

    const link = screen.getByRole('link', { name: '러닝 인구 증가' });
    expect(link).toHaveAttribute('href', 'https://example.com/trend');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('technology·product·connectionBadgeText가 모두 없으면 LG Connection 박스가 렌더되지 않는다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        technology={undefined}
        product={undefined}
        connectionBadgeText={undefined}
      />
    );

    expect(screen.queryByText('LG Connection')).not.toBeInTheDocument();
  });

  it('competitorStartup이 undefined면 Competitor & Startup 박스가 렌더되지 않는다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        competitorStartup={undefined}
      />
    );

    expect(screen.queryByText('Competitor & Startup')).not.toBeInTheDocument();
  });

  it('variant="trendMap"(기본값)이면 루트에 w-[501px], rounded-lg 클래스가 적용된다', () => {
    const { container } = render(<InformationRightSidebar {...defaultProps} />);

    expect(container.firstChild).toHaveClass('w-[501px]', 'rounded-lg');
  });

  it('variant="list"이면 루트에 w-full, h-full, justify-between 클래스가 적용된다', () => {
    const { container } = render(
      <InformationRightSidebar {...defaultProps} variant="list" />
    );

    expect(container.firstChild).toHaveClass(
      'w-full',
      'h-full',
      'justify-between'
    );
  });

  it('hashtags 배열의 각 항목이 # 접두사와 함께 렌더된다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        hashtags={['가전', 'AI', '트렌드']}
      />
    );

    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.getByText('트렌드')).toBeInTheDocument();
  });

  it('hashtags가 빈 배열이면 해시태그 영역에 아무 항목도 렌더되지 않는다', () => {
    const { container } = render(
      <InformationRightSidebar {...defaultProps} hashtags={[]} />
    );

    const hashtagMarkers = Array.from(
      container.querySelectorAll('span')
    ).filter((span) => span.textContent === '#');
    expect(hashtagMarkers).toHaveLength(0);
  });

  it('whyTrending 배열 각 항목이 li로 렌더된다', () => {
    render(<InformationRightSidebar {...defaultProps} />);

    expect(screen.getByText('1인 가구 증가')).toBeInTheDocument();
    expect(screen.getByText('AI 신선도 관리 수요 증가')).toBeInTheDocument();
  });

  it('whyTrending이 빈 배열이면 li가 렌더되지 않는다', () => {
    render(<InformationRightSidebar {...defaultProps} whyTrending={[]} />);

    expect(screen.getByText('Why Trending')).toBeInTheDocument();
    expect(screen.queryByText('1인 가구 증가')).not.toBeInTheDocument();
  });

  it('competitorStartup 배열 각 항목이 li로 렌더된다', () => {
    render(<InformationRightSidebar {...defaultProps} />);

    expect(screen.getByText('삼성전자')).toBeInTheDocument();
    expect(screen.getByText('스타트업 A')).toBeInTheDocument();
  });

  it('competitorStartup이 빈 배열이면 li가 렌더되지 않는다', () => {
    render(
      <InformationRightSidebar {...defaultProps} competitorStartup={[]} />
    );

    expect(screen.getByText('Competitor & Startup')).toBeInTheDocument();
    expect(screen.queryByText('삼성전자')).not.toBeInTheDocument();
  });

  it('latestComment가 있으면 닉네임/날짜/내용이 렌더된다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        latestComment={{
          id: '1',
          nickname: '김철수',
          date: '2024.01.01',
          content: '좋은 정보네요',
        }}
      />
    );

    expect(screen.getByText('김철수')).toBeInTheDocument();
    expect(screen.getByText('2024.01.01')).toBeInTheDocument();
    expect(screen.getByText('좋은 정보네요')).toBeInTheDocument();
  });

  it('latestComment가 undefined이면 댓글 미리보기 섹션이 렌더되지 않는다', () => {
    render(
      <InformationRightSidebar {...defaultProps} latestComment={undefined} />
    );

    expect(screen.queryByText('2024.01.01')).not.toBeInTheDocument();
  });

  it('latestComment.content에 "@닉네임" 패턴이 있으면 강조(font-bold) span으로 렌더된다', () => {
    render(
      <InformationRightSidebar
        {...defaultProps}
        latestComment={{
          id: '1',
          nickname: '김철수',
          date: '2024.01.01',
          content: '@영희 안녕하세요',
        }}
      />
    );

    expect(screen.getByText('@영희')).toHaveClass('font-bold');
  });

  it('latestComment.content에 @멘션이 없으면 강조 span 없이 그대로 렌더된다', () => {
    const { container } = render(
      <InformationRightSidebar
        {...defaultProps}
        latestComment={{
          id: '1',
          nickname: '김철수',
          date: '2024.01.01',
          content: '좋은 정보네요',
        }}
      />
    );

    expect(screen.getByText('좋은 정보네요')).toBeInTheDocument();
    expect(container.querySelector('.font-bold')).not.toBeInTheDocument();
  });

  it('"전체보기" 버튼 클릭 시 onViewAllCommentsClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleViewAllCommentsClick = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onViewAllCommentsClick={handleViewAllCommentsClick}
      />
    );

    await user.click(screen.getByRole('button', { name: '전체보기' }));

    expect(handleViewAllCommentsClick).toHaveBeenCalledTimes(1);
  });

  it('전체보기 모달에서 입력 후 전송하면 onCommentSubmit이 입력값과 onSuccess로 호출되고 입력창은 그대로다', async () => {
    const user = userEvent.setup();
    const handleCommentSubmit = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onCommentSubmit={handleCommentSubmit}
      />
    );

    await user.click(screen.getByRole('button', { name: '전체보기' }));
    await user.type(screen.getByRole('textbox'), '새 코멘트');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    expect(handleCommentSubmit).toHaveBeenCalledExactlyOnceWith(
      '새 코멘트',
      expect.any(Function)
    );
    expect(screen.getByRole('textbox')).toHaveValue('새 코멘트');
  });

  it('onCommentSubmit이 넘겨준 onSuccess를 호출하면 입력창이 비워진다', async () => {
    const user = userEvent.setup();
    const handleCommentSubmit = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onCommentSubmit={handleCommentSubmit}
      />
    );
    await user.click(screen.getByRole('button', { name: '전체보기' }));
    await user.type(screen.getByRole('textbox'), '새 코멘트');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    const [, onSuccess] = handleCommentSubmit.mock.calls[0];
    act(() => onSuccess());

    expect(screen.getByRole('textbox')).toHaveValue('');
  });

  it('onCommentSubmit이 없으면 전송을 눌러도 에러 없이 입력값이 유지된다', async () => {
    const user = userEvent.setup();
    render(<InformationRightSidebar {...defaultProps} />);

    await user.click(screen.getByRole('button', { name: '전체보기' }));
    await user.type(screen.getByRole('textbox'), '새 코멘트');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    expect(screen.getByRole('textbox')).toHaveValue('새 코멘트');
  });

  it('북마크 아이콘 버튼 클릭 시 onBookmarkClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleBookmarkClick = vi.fn();
    render(
      <InformationRightSidebar
        {...defaultProps}
        onBookmarkClick={handleBookmarkClick}
      />
    );

    const buttons = screen.getAllByRole('button');
    const bookmarkButton = buttons.find(
      (button) => button.textContent !== '전체보기'
    );
    await user.click(bookmarkButton!);

    expect(handleBookmarkClick).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <InformationRightSidebar {...defaultProps} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('flex');
  });
});
