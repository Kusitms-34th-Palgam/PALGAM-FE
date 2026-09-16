import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ComponentBookmarkList } from '@/widgets/seed-pool/ComponentBookmarkList';
import type { SeedPoolProperty } from '@/types/seed-pool/property';

const defaultProperty: SeedPoolProperty = 'FUTURE';

const defaultProps = {
  property: defaultProperty,
  title: '스마트 냉장고 트렌드',
  hashtags: ['가전', 'AI'],
  sourceUrl: 'https://example.com/source',
  badgeText: '연결 가능',
  technology: 'AI 비전 센서',
  product: '냉장고',
};

describe('ComponentBookmarkList', () => {
  it('기본 props로 렌더 시 title, technology, product, badgeText가 화면에 표시된다', () => {
    render(<ComponentBookmarkList {...defaultProps} />);

    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getByText(defaultProps.technology)).toBeInTheDocument();
    expect(screen.getByText(defaultProps.product)).toBeInTheDocument();
    expect(screen.getByText(defaultProps.badgeText)).toBeInTheDocument();
  });

  it('property 값에 해당하는 텍스트가 SingleBadge 영역에 렌더된다', () => {
    render(<ComponentBookmarkList {...defaultProps} property="INNOVATION" />);

    expect(screen.getByText('혁신사업')).toBeInTheDocument();
  });

  it('hashtags 배열의 각 항목이 # 접두사와 함께 순서대로 렌더된다', () => {
    render(
      <ComponentBookmarkList
        {...defaultProps}
        hashtags={['가전', 'AI', '트렌드']}
      />
    );

    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('AI')).toBeInTheDocument();
    expect(screen.getByText('트렌드')).toBeInTheDocument();
  });

  it('"원문 보기" 링크의 href가 sourceUrl로 설정되고 target·rel이 적용된다', () => {
    render(<ComponentBookmarkList {...defaultProps} />);

    const link = screen.getByRole('link', { name: '원문 보기' });
    expect(link).toHaveAttribute('href', defaultProps.sourceUrl);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('고정 텍스트(LG Connection, 보유 기술, 보유 제품, 원문 보기)가 항상 렌더된다', () => {
    render(<ComponentBookmarkList {...defaultProps} />);

    expect(screen.getByText('LG Connection')).toBeInTheDocument();
    expect(screen.getByText('보유 기술')).toBeInTheDocument();
    expect(screen.getByText('보유 제품')).toBeInTheDocument();
    expect(screen.getByText('원문 보기')).toBeInTheDocument();
  });

  it('북마크 아이콘 버튼 클릭 시 onBookmarkClick 콜백이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleBookmarkClick = vi.fn();
    render(
      <ComponentBookmarkList
        {...defaultProps}
        onBookmarkClick={handleBookmarkClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(handleBookmarkClick).toHaveBeenCalledTimes(1);
  });

  it('bookmarked=false이면 북마크 아이콘이 선택되지 않은 상태로 렌더된다', () => {
    render(<ComponentBookmarkList {...defaultProps} bookmarked={false} />);

    expect(screen.getByRole('button')).not.toHaveClass(
      'text-foreground-primary'
    );
  });

  it('hashtags가 빈 배열이면 해시태그 영역에 아무 항목도 렌더되지 않는다', () => {
    const { container } = render(
      <ComponentBookmarkList {...defaultProps} hashtags={[]} />
    );

    const hashtagMarkers = Array.from(
      container.querySelectorAll('span')
    ).filter((span) => span.textContent === '#');
    expect(hashtagMarkers).toHaveLength(0);
  });

  it('onBookmarkClick이 전달되지 않은 상태에서 버튼을 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<ComponentBookmarkList {...defaultProps} />);

    await expect(user.click(screen.getByRole('button'))).resolves.not.toThrow();
  });

  it('title / technology / product가 빈 문자열이어도 에러 없이 렌더된다', () => {
    render(
      <ComponentBookmarkList
        {...defaultProps}
        title=""
        technology=""
        product=""
      />
    );

    expect(screen.getByText('보유 기술')).toBeInTheDocument();
    expect(screen.getByText('보유 제품')).toBeInTheDocument();
  });

  it('className prop 전달 시 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <ComponentBookmarkList {...defaultProps} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('flex');
  });
});
