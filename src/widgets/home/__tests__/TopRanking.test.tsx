import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { TopRanking, type TopRankingItem } from '@/widgets/home/TopRanking';

const leftItems: TopRankingItem[] = [
  { id: 'l1', label: '가전', value: 90, maxValue: 100 },
  { id: 'l2', label: '뷰티', value: 80, maxValue: 100 },
  { id: 'l3', label: '식품', value: 70, maxValue: 100 },
  { id: 'l4', label: '패션', value: 60, maxValue: 100 },
];

const rightItems: TopRankingItem[] = [
  { id: 'r1', label: '헬스', value: 50, maxValue: 100 },
  { id: 'r2', label: '스포츠', value: 40, maxValue: 100 },
];

describe('TopRanking', () => {
  it('헤더 문구·탭 라벨·초기 선택 탭(leftItems) 항목이 렌더된다', () => {
    render(
      <TopRanking
        leftTabLabel="트렌드"
        rightTabLabel="AX"
        leftItems={leftItems}
        rightItems={rightItems}
      />
    );

    expect(screen.getByText('주요 순위')).toBeInTheDocument();
    expect(screen.getByText('클릭시 필터로 이동')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /트렌드/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /AX/ })).toBeInTheDocument();

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('90')).toBeInTheDocument();
  });

  it('leftItems가 빈 배열이면 에러 없이 렌더되고 아이템이 노출되지 않는다', () => {
    render(
      <TopRanking
        leftTabLabel="트렌드"
        rightTabLabel="AX"
        leftItems={[]}
        rightItems={rightItems}
      />
    );

    expect(screen.getByText('주요 순위')).toBeInTheDocument();
    expect(screen.queryByText('가전')).not.toBeInTheDocument();
  });

  it('leftItems가 9개 이상이면 상위 8개까지만 렌더되고 9번째 이후는 노출되지 않는다', () => {
    const manyItems: TopRankingItem[] = Array.from({ length: 9 }, (_, i) => ({
      id: `item-${i + 1}`,
      label: `항목${i + 1}`,
      value: 100 - i,
      maxValue: 100,
    }));

    render(
      <TopRanking
        leftTabLabel="트렌드"
        rightTabLabel="AX"
        leftItems={manyItems}
        rightItems={rightItems}
      />
    );

    expect(screen.getByText('항목8')).toBeInTheDocument();
    expect(screen.queryByText('항목9')).not.toBeInTheDocument();
  });

  it('상위 3개는 Top 랭크 색상, 4번째부터는 Default 랭크 색상 클래스가 적용된다', () => {
    render(
      <TopRanking
        leftTabLabel="트렌드"
        rightTabLabel="AX"
        leftItems={leftItems}
        rightItems={rightItems}
      />
    );

    expect(screen.getByText('90').closest('div')).toHaveClass(
      'bg-background-primary'
    );
    expect(screen.getByText('80').closest('div')).toHaveClass(
      'bg-background-primary'
    );
    expect(screen.getByText('70').closest('div')).toHaveClass(
      'bg-background-primary'
    );
    expect(screen.getByText('60').closest('div')).toHaveClass(
      'bg-background-tetiary-darker'
    );
    expect(screen.getByText('60').closest('div')).not.toHaveClass(
      'bg-background-primary'
    );
  });

  it('rightTabLabel 버튼 클릭 시 leftItems는 사라지고 rightItems가 렌더된다', async () => {
    const user = userEvent.setup();
    render(
      <TopRanking
        leftTabLabel="트렌드"
        rightTabLabel="AX"
        leftItems={leftItems}
        rightItems={rightItems}
      />
    );

    await user.click(screen.getByRole('button', { name: /AX/ }));

    expect(screen.queryByText('가전')).not.toBeInTheDocument();
    expect(screen.getByText('헬스')).toBeInTheDocument();
    expect(screen.getByText('스포츠')).toBeInTheDocument();
  });

  it('onItemClick이 있으면 button으로 렌더되고 클릭 시 해당 item 객체로 정확히 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleItemClick = vi.fn();
    render(
      <TopRanking
        leftTabLabel="트렌드"
        rightTabLabel="AX"
        leftItems={leftItems}
        rightItems={rightItems}
        onItemClick={handleItemClick}
      />
    );

    const itemButton = screen.getByText('가전').closest('button');
    expect(itemButton).toBeInTheDocument();

    await user.click(itemButton as HTMLElement);

    expect(handleItemClick).toHaveBeenCalledTimes(1);
    expect(handleItemClick).toHaveBeenCalledWith(leftItems[0]);
  });

  it('onItemClick이 없으면 아이템이 button이 아닌 형태로 렌더된다', () => {
    render(
      <TopRanking
        leftTabLabel="트렌드"
        rightTabLabel="AX"
        leftItems={leftItems}
        rightItems={rightItems}
      />
    );

    expect(screen.getByText('가전').closest('button')).not.toBeInTheDocument();
  });
});
