import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MarketCard } from '@/widgets/seed-pool/MarketCard';

const defaultMarket = {
  currentSize: { year: 2025, value: 1500, unit: '억원' as const },
  recentGrowth: 35,
  forecastCagr: 4.8,
  historicalCagr: null,
  historicalCagrPeriodYears: null,
};

const getGrowthArrow = () =>
  screen.getByText(/작년 대비/).parentElement?.querySelector('svg');

describe('MarketCard', () => {
  it('억원 규모는 숫자 + 억원, USD_MILLION 규모는 $ + 2.4B로 표시된다', () => {
    const { rerender } = render(<MarketCard market={defaultMarket} />);
    expect(screen.getByText('1500')).toBeInTheDocument();
    expect(screen.getByText('억원')).toBeInTheDocument();

    rerender(
      <MarketCard
        market={{
          ...defaultMarket,
          currentSize: { year: 2025, value: 2400, unit: 'USD_MILLION' },
        }}
      />
    );
    expect(screen.getByText('$')).toBeInTheDocument();
    expect(screen.getByText('2.4B')).toBeInTheDocument();
    expect(screen.queryByText('억원')).not.toBeInTheDocument();
  });

  it('currentSize가 null이면 규모 자리에 "-"를 표시한다', () => {
    render(<MarketCard market={{ ...defaultMarket, currentSize: null }} />);

    expect(screen.getByText('현재 시장 규모')).toBeInTheDocument();
    expect(screen.queryByText('1500')).not.toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();
  });

  it('recentGrowth는 절댓값으로 표시되고 양수·음수는 서로 반대 방향 화살표를 쓴다', () => {
    const { rerender } = render(<MarketCard market={defaultMarket} />);
    expect(screen.getByText('35%')).toBeInTheDocument();
    expect(getGrowthArrow()).toHaveClass('-rotate-90');

    rerender(<MarketCard market={{ ...defaultMarket, recentGrowth: -12.5 }} />);
    expect(screen.getByText('12.5%')).toBeInTheDocument();
    expect(getGrowthArrow()).toHaveClass('rotate-90');
    expect(getGrowthArrow()).not.toHaveClass('-rotate-90');
  });

  it('recentGrowth가 0이면 화살표가 없고, null이면 "작년 대비" 줄이 숨겨진다', () => {
    const { rerender } = render(
      <MarketCard market={{ ...defaultMarket, recentGrowth: 0 }} />
    );
    expect(screen.getByText('0%')).toBeInTheDocument();
    expect(getGrowthArrow()).toBeNull();

    rerender(<MarketCard market={{ ...defaultMarket, recentGrowth: null }} />);
    expect(screen.queryByText(/작년 대비/)).not.toBeInTheDocument();
  });

  it('forecastCagr는 부호 있는 %로 표시되고 null이면 "-"로 표시된다', () => {
    const { rerender } = render(<MarketCard market={defaultMarket} />);
    expect(screen.getByText('+4.8%')).toBeInTheDocument();

    rerender(<MarketCard market={{ ...defaultMarket, forecastCagr: -2 }} />);
    expect(screen.getByText('-2%')).toBeInTheDocument();

    rerender(<MarketCard market={{ ...defaultMarket, forecastCagr: null }} />);
    expect(screen.getByText('전망 CAGR').nextElementSibling).toHaveTextContent(
      '-'
    );
  });

  it('historicalCagr가 null이면 "미확인" 뱃지, 값이 있으면 부호 있는 %(뱃지 없음)로 표시된다', () => {
    const { rerender } = render(<MarketCard market={defaultMarket} />);
    expect(screen.getByText('미확인')).toBeInTheDocument();

    rerender(<MarketCard market={{ ...defaultMarket, historicalCagr: 3.2 }} />);
    expect(screen.getByText('+3.2%')).toBeInTheDocument();
    expect(screen.queryByText('미확인')).not.toBeInTheDocument();
  });

  it('과거 CAGR 값과 산정 기간이 있으면 "22-25년 기준"을 표시하고, 없으면 기간 문구를 숨긴다', () => {
    const { rerender } = render(<MarketCard market={defaultMarket} />);
    expect(screen.queryByText(/년 기준/)).not.toBeInTheDocument();

    rerender(
      <MarketCard
        market={{
          ...defaultMarket,
          historicalCagr: 3.2,
          historicalCagrPeriodYears: 3,
        }}
      />
    );
    expect(screen.getByText('22-25년 기준')).toBeInTheDocument();

    rerender(<MarketCard market={{ ...defaultMarket, historicalCagr: 3.2 }} />);
    expect(screen.queryByText(/년 기준/)).not.toBeInTheDocument();
  });

  it('onClick을 주면 헤더가 버튼이 되어 클릭 시 onClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<MarketCard market={defaultMarket} onClick={handleClick} />);

    await user.click(screen.getByRole('button', { name: '시장성' }));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
