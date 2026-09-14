import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { RankingBarItem } from '@/widgets/home/RankingBarItem';

describe('RankingBarItem', () => {
  it('rank, label, barItemProps(value)가 그대로 렌더된다', () => {
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 50, maxValue: 100 }}
      />
    );

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('가전')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();
  });

  it('onClick이 없으면 div로 렌더되어 button 역할이 존재하지 않는다', () => {
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 50, maxValue: 100 }}
      />
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('onClick이 있으면 button으로 렌더된다', () => {
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 50, maxValue: 100 }}
        onClick={() => {}}
      />
    );

    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('클릭하면 onClick 핸들러가 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 50, maxValue: 100 }}
        onClick={handleClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('selected 기본값(false)이면 hover 배경 클래스가 적용된다', () => {
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 50, maxValue: 100 }}
      />
    );

    const wrapper = screen.getByText('1').parentElement?.parentElement;
    expect(wrapper).toHaveClass('hover:bg-background-secondary-darker');
    expect(wrapper).not.toHaveClass('bg-background-tetiary');
  });

  it('selected=true이면 bg-background-tetiary 클래스가 적용된다', () => {
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 50, maxValue: 100 }}
        selected
      />
    );

    const wrapper = screen.getByText('1').parentElement?.parentElement;
    expect(wrapper).toHaveClass('bg-background-tetiary');
  });

  it('barItemProps가 BarItem에 그대로 전달된다', () => {
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 30, maxValue: 60 }}
      />
    );

    expect(screen.getByText('30')).toBeInTheDocument();
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(
      <RankingBarItem
        rank={1}
        label="가전"
        barItemProps={{ value: 50, maxValue: 100 }}
        className="custom-class"
      />
    );

    expect(
      screen.getByText('가전').closest('div.custom-class')
    ).toBeInTheDocument();
  });
});
