import { render, screen, within } from '@testing-library/react';
import { MarketMetrics } from '@/widgets/seed-pool/MarketMetrics';

const baseMarket = {
  currentSize: { year: 2025, value: 1500, unit: '억원' as const },
  recentGrowth: 35,
  forecastCagr: 4.8,
  historicalCagr: 3.2,
  historicalCagrPeriodYears: 3,
};

// 라벨 span → 값 줄 div → CAGR 박스
const getCagrBox = (label: string) =>
  screen.getByText(label).parentElement!.parentElement!;

describe('MarketMetrics 과거 CAGR 기간 문구', () => {
  it('currentSize가 null이면 과거 CAGR 값이 있어도 기간 문구를 숨긴다', () => {
    render(<MarketMetrics market={{ ...baseMarket, currentSize: null }} />);

    expect(screen.getByText('+3.2%')).toBeInTheDocument();
    expect(screen.queryByText(/년 기준/)).not.toBeInTheDocument();
  });

  it('historicalCagr가 null이면 기간이 있어도 "미확인" 뱃지만 표시하고 기간 문구는 숨긴다', () => {
    render(<MarketMetrics market={{ ...baseMarket, historicalCagr: null }} />);

    expect(screen.getByText('미확인')).toBeInTheDocument();
    expect(screen.queryByText(/년 기준/)).not.toBeInTheDocument();
  });

  it('세기 경계(2001년, 3년)에서는 두 자리 연도로 "98-01년 기준"을 표시한다', () => {
    render(
      <MarketMetrics
        market={{
          ...baseMarket,
          currentSize: { year: 2001, value: 1500, unit: '억원' },
        }}
      />
    );

    expect(screen.getByText('98-01년 기준')).toBeInTheDocument();
  });

  it('historicalCagr가 0이어도 값으로 취급해 "0%"와 기간 문구를 표시한다', () => {
    render(<MarketMetrics market={{ ...baseMarket, historicalCagr: 0 }} />);

    const historicalBox = within(getCagrBox('과거 CAGR'));
    expect(historicalBox.getByText('0%')).toBeInTheDocument();
    expect(historicalBox.getByText('22-25년 기준')).toBeInTheDocument();
    expect(screen.queryByText('미확인')).not.toBeInTheDocument();
  });

  it('기간 문구는 과거 CAGR 행에만 붙고 전망 CAGR 행에는 붙지 않는다', () => {
    render(<MarketMetrics market={baseMarket} />);

    expect(
      within(getCagrBox('과거 CAGR')).getByText('22-25년 기준')
    ).toBeInTheDocument();
    expect(
      within(getCagrBox('전망 CAGR')).queryByText(/년 기준/)
    ).not.toBeInTheDocument();
  });
});
