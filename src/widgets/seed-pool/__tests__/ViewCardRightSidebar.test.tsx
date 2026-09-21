import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { ViewCardRightSidebar } from '@/widgets/seed-pool/ViewCardRightSidebar';

const items = [
  {
    id: '1',
    businessDivision: 'KITCHEN_SOLUTION' as const,
    title: 'AI 냉장고',
    hashtags: ['가전'],
    score: 85,
    date: '2025.01.01',
  },
  {
    id: '2',
    businessDivision: 'LIVING_SOLUTION' as const,
    title: '스마트 세탁기',
    hashtags: ['가전'],
    score: 72,
    date: '2025.01.02',
  },
];

describe('ViewCardRightSidebar', () => {
  it('기본 props로 렌더 시 각 아이템의 title과 score가 모두 표시된다', () => {
    render(<ViewCardRightSidebar viewType="trendMap" items={items} />);

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('85점')).toBeInTheDocument();
    expect(screen.getByText('스마트 세탁기')).toBeInTheDocument();
    expect(screen.getByText('72점')).toBeInTheDocument();
  });

  it('items가 빈 배열이면 ViewCard는 렌더되지 않지만 헤더/푸터 텍스트는 표시된다', () => {
    render(<ViewCardRightSidebar viewType="trendMap" items={[]} />);

    expect(screen.queryByText('AI 냉장고')).not.toBeInTheDocument();
    expect(screen.getByText('최근 본')).toBeInTheDocument();
    expect(
      screen.getByText('최근 본 내역은 최대 20개까지 볼 수 있습니다.')
    ).toBeInTheDocument();
    expect(screen.getByText('빈 화면을 누르면 닫힙니다')).toBeInTheDocument();
  });

  it('viewType이 trendMap이면 헤더와 푸터 텍스트가 모두 렌더된다', () => {
    render(<ViewCardRightSidebar viewType="trendMap" items={items} />);

    expect(screen.getByText('최근 본')).toBeInTheDocument();
    expect(
      screen.getByText('최근 본 내역은 최대 20개까지 볼 수 있습니다.')
    ).toBeInTheDocument();
    expect(screen.getByText('빈 화면을 누르면 닫힙니다')).toBeInTheDocument();
  });

  // 리스트뷰는 빈 화면 클릭으로 닫히는 동작이 없어 그 안내 문구도 렌더하지 않는다
  it('viewType이 list이면 헤더 텍스트는 렌더되지만 푸터 문구는 렌더되지 않는다', () => {
    render(<ViewCardRightSidebar viewType="list" items={items} />);

    expect(screen.getByText('최근 본')).toBeInTheDocument();
    expect(
      screen.getByText('최근 본 내역은 최대 20개까지 볼 수 있습니다.')
    ).toBeInTheDocument();
    expect(
      screen.queryByText('빈 화면을 누르면 닫힙니다')
    ).not.toBeInTheDocument();
  });

  it('viewType이 trendMap이면 wrapper에 max-h-[952px]와 rounded-lg 클래스가 포함된다', () => {
    render(<ViewCardRightSidebar viewType="trendMap" items={items} />);

    const wrapper = screen
      .getByText('최근 본')
      .closest('div.max-h-\\[952px\\]');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper).toHaveClass('rounded-lg');
  });

  it('viewType이 list이면 wrapper에 h-full이 포함되고 max-h-[952px]/rounded-lg는 포함되지 않는다', () => {
    render(<ViewCardRightSidebar viewType="list" items={items} />);

    const wrapper = screen.getByText('최근 본').closest('div.h-full');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper).not.toHaveClass('max-h-[952px]');
    expect(wrapper).not.toHaveClass('rounded-lg');
  });

  it('닫기 버튼을 클릭하면 onClose가 호출된다', async () => {
    const onClose = vi.fn();
    render(
      <ViewCardRightSidebar
        viewType="trendMap"
        items={items}
        onClose={onClose}
      />
    );

    await userEvent.click(screen.getByRole('button', { name: '닫기' }));

    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 wrapper에 커스텀 클래스가 기존 클래스와 함께 포함된다', () => {
    render(
      <ViewCardRightSidebar
        viewType="trendMap"
        items={items}
        className="custom-class"
      />
    );

    const wrapper = screen.getByText('최근 본').closest('div.custom-class');
    expect(wrapper).toBeInTheDocument();
    expect(wrapper).toHaveClass('max-h-[952px]', 'rounded-lg');
  });
});
