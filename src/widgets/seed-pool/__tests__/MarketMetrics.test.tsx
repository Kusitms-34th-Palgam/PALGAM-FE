import { render, screen } from '@testing-library/react';
import { MarketMetrics } from '@/widgets/seed-pool/MarketMetrics';

const defaultMarket = {
  currentSize: { year: 2025, value: 1500, unit: '억원' as const },
  recentGrowth: 35,
  forecastCagr: 4.8,
  historicalCagr: 3.2,
};

describe('MarketMetrics', () => {
  it('전망 CAGR 아래에는 "25-30년 기준", 과거 CAGR 아래에는 "20-25년 기준"이 표시된다', () => {
    render(<MarketMetrics market={defaultMarket} />);

    const forecastRow = screen.getByText('전망 CAGR').parentElement;
    expect(forecastRow?.nextElementSibling).toHaveTextContent('25-30년 기준');

    const historicalRow = screen.getByText('과거 CAGR').parentElement;
    expect(historicalRow?.nextElementSibling).toHaveTextContent('20-25년 기준');
  });

  it('시장 규모·작년 대비 성장률·CAGR 값이 정상적으로 표시된다', () => {
    render(<MarketMetrics market={defaultMarket} />);

    expect(screen.getByText('1500')).toBeInTheDocument();
    expect(screen.getByText('억원')).toBeInTheDocument();
    expect(screen.getByText('35%')).toBeInTheDocument();
    expect(screen.getByText('+4.8%')).toBeInTheDocument();
    expect(screen.getByText('+3.2%')).toBeInTheDocument();
  });

  it('currentSize가 null이면 규모 자리에 "-"를 표시한다', () => {
    render(<MarketMetrics market={{ ...defaultMarket, currentSize: null }} />);

    expect(screen.getByText('현재 시장 규모')).toBeInTheDocument();
    expect(screen.queryByText('1500')).not.toBeInTheDocument();
    expect(screen.getByText('-')).toBeInTheDocument();
  });

  it('recentGrowth가 null이면 "작년 대비" 줄이 숨겨진다', () => {
    render(<MarketMetrics market={{ ...defaultMarket, recentGrowth: null }} />);

    expect(screen.queryByText(/작년 대비/)).not.toBeInTheDocument();
  });

  it('historicalCagr가 null이면 "미확인" 뱃지가 표시된다', () => {
    render(
      <MarketMetrics market={{ ...defaultMarket, historicalCagr: null }} />
    );

    expect(screen.getByText('미확인')).toBeInTheDocument();
    expect(screen.queryByText('+3.2%')).not.toBeInTheDocument();
  });

  it('forecastCagr가 null이면 "-"가 표시된다', () => {
    render(<MarketMetrics market={{ ...defaultMarket, forecastCagr: null }} />);

    expect(screen.getByText('전망 CAGR').nextElementSibling).toHaveTextContent(
      '-'
    );
  });
});
