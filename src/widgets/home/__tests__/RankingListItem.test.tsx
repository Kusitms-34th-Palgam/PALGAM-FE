import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { RankingListItem } from '@/widgets/home/RankingListItem';

describe('RankingListItem', () => {
  it('rank, title, businessDivision, score가 그대로 렌더된다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={2}
      />
    );

    expect(screen.getByText('1')).toBeInTheDocument();
    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('85점')).toBeInTheDocument();
  });

  it('score=0이면 "0점"이 렌더된다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={0}
        rankChangeCount={0}
      />
    );

    expect(screen.getByText('0점')).toBeInTheDocument();
  });

  it('rankChangeDirection 기본값(up)일 때 rankChangeCount 숫자가 렌더된다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={3}
      />
    );

    expect(screen.getByText('3')).toBeInTheDocument();
  });

  it("rankChangeDirection='none'이면 카운트 숫자 대신 아이콘만 렌더된다", () => {
    const { container } = render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeDirection="none"
        rankChangeCount={3}
      />
    );

    expect(screen.queryByText('3')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('selected 기본값(false)이면 bg-background-normal 클래스가 적용된다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={5}
      />
    );

    expect(screen.getByText('1').parentElement).toHaveClass(
      'bg-background-normal'
    );
  });

  it('selected=true이면 bg-background-secondary-darker 클래스가 적용된다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={5}
        selected
      />
    );

    expect(screen.getByText('1').parentElement).toHaveClass(
      'bg-background-secondary-darker'
    );
  });

  it('onClick이 없으면 div로 렌더되어 button 역할이 존재하지 않는다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={1}
      />
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });

  it('onClick이 있으면 button으로 렌더된다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={1}
        onClick={() => {}}
      />
    );

    expect(screen.getByRole('button')).toBeInTheDocument();
  });

  it('클릭하면 onClick 핸들러가 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={1}
        onClick={handleClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(
      <RankingListItem
        rank={1}
        title="AI 냉장고"
        businessDivision="KITCHEN_SOLUTION"
        score={85}
        rankChangeCount={1}
        className="custom-class"
      />
    );

    expect(
      screen.getByText('AI 냉장고').closest('div.custom-class')
    ).toBeInTheDocument();
  });
});
