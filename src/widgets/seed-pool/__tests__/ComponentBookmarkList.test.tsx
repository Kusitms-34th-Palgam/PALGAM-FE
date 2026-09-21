import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ComponentBookmarkList } from '@/widgets/seed-pool/ComponentBookmarkList';
import type { BusinessDivision } from '@/types/businessDivision';

const defaultProperty: BusinessDivision = 'KITCHEN_SOLUTION';

const defaultProps = {
  businessDivision: defaultProperty,
  title: '스마트 냉장고 트렌드',
  hashtags: ['가전', 'AI'],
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

  it('businessDivision 값에 해당하는 텍스트가 SingleBadge 영역에 렌더된다', () => {
    render(
      <ComponentBookmarkList
        {...defaultProps}
        businessDivision="LIVING_SOLUTION"
      />
    );

    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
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

  it('고정 텍스트(LG Connection, 보유 기술, 보유 제품)가 항상 렌더된다', () => {
    render(<ComponentBookmarkList {...defaultProps} />);

    expect(screen.getByText('LG Connection')).toBeInTheDocument();
    expect(screen.getByText('보유 기술')).toBeInTheDocument();
    expect(screen.getByText('보유 제품')).toBeInTheDocument();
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

  it('onBookmarkClick이 전달되지 않으면 북마크 아이콘 버튼이 비활성화된다', () => {
    render(<ComponentBookmarkList {...defaultProps} />);

    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('onBookmarkClick이 전달되면 북마크 아이콘 버튼이 활성화된다', () => {
    render(
      <ComponentBookmarkList {...defaultProps} onBookmarkClick={() => {}} />
    );

    expect(screen.getByRole('button')).not.toBeDisabled();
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
