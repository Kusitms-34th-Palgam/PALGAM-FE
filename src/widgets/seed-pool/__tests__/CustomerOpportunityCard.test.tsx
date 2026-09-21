import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CustomerOpportunityCard } from '@/widgets/seed-pool/CustomerOpportunityCard';

const defaultOpportunity = {
  score: 38.88,
  problemExperience: 58.33,
  solvability: 50,
  purchaseBehavior: 33.33,
  interestSignal: 12.5,
};

describe('CustomerOpportunityCard', () => {
  it('헤더 점수와 4개 항목의 라벨·점수가 표시된다 (소수 2자리, 정수는 "50점")', () => {
    render(
      <CustomerOpportunityCard customerOpportunity={defaultOpportunity} />
    );

    expect(screen.getByText('38.88점')).toBeInTheDocument();
    expect(screen.getByText('문제 경험').nextElementSibling).toHaveTextContent(
      '58.33점'
    );
    expect(
      screen.getByText('해결 가능성').nextElementSibling
    ).toHaveTextContent('50점');
    expect(
      screen.getByText('구매 · 사용 행동').nextElementSibling
    ).toHaveTextContent('33.33점');
    expect(screen.getByText('관심 신호').nextElementSibling).toHaveTextContent(
      '12.5점'
    );
  });

  it('헤더 점수·항목 점수가 null이면 각각 "-"로 표시된다', () => {
    render(
      <CustomerOpportunityCard
        customerOpportunity={{
          score: null,
          problemExperience: null,
          solvability: null,
          purchaseBehavior: null,
          interestSignal: null,
        }}
      />
    );

    // 헤더 1 + 항목 4
    expect(screen.getAllByText('-')).toHaveLength(5);
  });

  it('onClick이 있으면 "고객 기회" 헤더가 버튼이 되어 클릭 시 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <CustomerOpportunityCard
        customerOpportunity={defaultOpportunity}
        onClick={handleClick}
      />
    );

    await user.click(screen.getByRole('button', { name: /고객 기회/ }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('onClick이 없으면 헤더는 버튼이 아니다', () => {
    render(
      <CustomerOpportunityCard customerOpportunity={defaultOpportunity} />
    );

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
  });
});
