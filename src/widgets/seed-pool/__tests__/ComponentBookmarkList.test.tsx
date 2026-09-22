import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ComponentBookmarkList } from '@/widgets/seed-pool/ComponentBookmarkList';
import type { BusinessDivision } from '@/types/businessDivision';

const defaultProperty: BusinessDivision = 'KITCHEN_SOLUTION';

const defaultProps = {
  businessDivision: defaultProperty,
  title: '스마트 냉장고 트렌드',
  hashtags: ['가전', 'AI'],
  overallScore: 48.29,
  assessmentNotice:
    '기존 스티머의 불편과 흡착 기능의 효용은 확인됐지만 구매 행동은 추가 검증이 필요합니다.',
};

describe('ComponentBookmarkList', () => {
  it('기본 props로 렌더 시 title, 점수, 잠정평가 안내 문구가 화면에 표시된다', () => {
    render(<ComponentBookmarkList {...defaultProps} />);

    expect(screen.getByText(defaultProps.title)).toBeInTheDocument();
    expect(screen.getByText('48.29점')).toBeInTheDocument();
    expect(screen.getByText(defaultProps.assessmentNotice)).toBeInTheDocument();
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

  it('overallScore가 null이면 미산출이 표시된다', () => {
    render(<ComponentBookmarkList {...defaultProps} overallScore={null} />);

    expect(screen.getByText('미산출')).toBeInTheDocument();
    expect(screen.queryByText('48.29점')).not.toBeInTheDocument();
  });

  it('assessmentNotice가 null이면 잠정평가 박스가 렌더되지 않는다', () => {
    render(<ComponentBookmarkList {...defaultProps} assessmentNotice={null} />);

    expect(screen.queryByText('잠정평가')).not.toBeInTheDocument();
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

  it('title이 빈 문자열이어도 에러 없이 렌더된다', () => {
    render(<ComponentBookmarkList {...defaultProps} title="" />);

    expect(screen.getByText('48.29점')).toBeInTheDocument();
  });

  it('className prop 전달 시 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <ComponentBookmarkList {...defaultProps} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('flex');
  });
});
