import { render, screen, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  MarketDetailPanel,
  type MarketDetail,
} from '@/widgets/seed-pool/MarketDetailPanel';

const market = {
  currentSize: { year: 2025, value: 1.5, unit: 'billion' as const },
  recentGrowth: 12.5,
  forecastCagr: 18.2,
  historicalCagr: null,
};

const detail: MarketDetail = {
  score: 77.5,
  growthTrendLabel: '급가속',
  growthRateChangePp: 5.7,
  series: [
    { year: 2022, value: 1.18, unit: 'USD_BILLION' },
    { year: 2025, value: 1.5, unit: 'USD_BILLION' },
    { year: 2028, value: 2.477, unit: 'USD_BILLION' },
  ],
  scopeType: 'adjacent',
  scopeLabel: '인접 시장 참고',
  geography: '글로벌',
  currency: 'USD',
  baseYear: 2025,
};

const defaultProps = {
  title: '로봇팔을 탑재한 로봇청소기',
  hashtags: ['로봇청소기', '로봇팔'],
  market,
  detail,
  onBack: vi.fn(),
};

const getRow = (label: string) =>
  screen.getByText(label).parentElement as HTMLElement;

describe('MarketDetailPanel', () => {
  it('우측 상단에 고정 라벨 "부분 평가"와 시장 점수를 표시한다', () => {
    render(<MarketDetailPanel {...defaultProps} />);

    expect(screen.getByText('부분 평가')).toBeInTheDocument();
    expect(screen.getByText('77.5점')).toBeInTheDocument();
  });

  it('점수가 null이면 점수 자리에 "-"를 표시한다', () => {
    render(
      <MarketDetailPanel
        {...defaultProps}
        detail={{ ...detail, score: null }}
      />
    );

    expect(screen.getByText('부분 평가').nextElementSibling).toHaveTextContent(
      '-'
    );
  });

  it('성장 추이는 growthTrendLabel을 그대로 표시한다', () => {
    render(<MarketDetailPanel {...defaultProps} />);

    const row = within(getRow('성장 추이'));
    expect(row.getByText('급가속')).toBeInTheDocument();
    expect(row.queryByText('미확인')).not.toBeInTheDocument();
  });

  it('growthTrendLabel이 null이면 성장 추이에 "미확인" 뱃지를 표시한다', () => {
    render(
      <MarketDetailPanel
        {...defaultProps}
        detail={{ ...detail, growthTrendLabel: null }}
      />
    );

    expect(within(getRow('성장 추이')).getByText('미확인')).toBeInTheDocument();
  });

  it('성장률 변화는 부호 있는 %p와 라벨을 함께 표시한다', () => {
    render(<MarketDetailPanel {...defaultProps} />);

    expect(
      within(getRow('성장률 변화')).getByText('+5.7%p 급가속')
    ).toBeInTheDocument();
  });

  it('growthRateChangePp가 null이면 성장률 변화에 "미확인" 뱃지를 표시한다', () => {
    render(
      <MarketDetailPanel
        {...defaultProps}
        detail={{ ...detail, growthRateChangePp: null }}
      />
    );

    expect(
      within(getRow('성장률 변화')).getByText('미확인')
    ).toBeInTheDocument();
  });

  it('growthRateChangePp가 0이면 미확인이 아니라 "0%p"로 표시한다', () => {
    render(
      <MarketDetailPanel
        {...defaultProps}
        detail={{ ...detail, growthRateChangePp: 0, growthTrendLabel: '유지' }}
      />
    );

    const row = within(getRow('성장률 변화'));
    expect(row.getByText('0%p 유지')).toBeInTheDocument();
    expect(row.queryByText('미확인')).not.toBeInTheDocument();
  });

  it('라벨이 없고 변화 수치만 있으면 라벨 없이 수치만 표시한다', () => {
    render(
      <MarketDetailPanel
        {...defaultProps}
        detail={{ ...detail, growthTrendLabel: null }}
      />
    );

    expect(
      within(getRow('성장률 변화')).getByText('+5.7%p')
    ).toBeInTheDocument();
  });

  it('뒤로 버튼은 onBack, 닫기 버튼은 onClose를 각각 1회 호출한다', async () => {
    const user = userEvent.setup();
    const handleBack = vi.fn();
    const handleClose = vi.fn();
    render(
      <MarketDetailPanel
        {...defaultProps}
        onBack={handleBack}
        onClose={handleClose}
      />
    );

    await user.click(screen.getByRole('button', { name: '시장성 상세' }));
    await user.click(screen.getByRole('button', { name: '닫기' }));

    expect(handleBack).toHaveBeenCalledTimes(1);
    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('그래프의 현재 연도는 실제 오늘 날짜를 기준으로 하고, market.currentSize와는 무관하다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2025-06-15'));

    const series = [
      { year: 2024, value: 1.33, unit: 'USD_BILLION' as const },
      { year: 2025, value: 1.5, unit: 'USD_BILLION' as const },
      { year: 2030, value: 3, unit: 'USD_BILLION' as const },
    ];
    const getDotX = () =>
      Number(
        screen
          .getByRole('img', { name: /^2025년/ })
          .querySelector('circle')
          ?.getAttribute('cx')
      );
    const { rerender } = render(
      <MarketDetailPanel {...defaultProps} detail={{ ...detail, series }} />
    );
    // 오늘(2025) 기준 → 범위 [2020, 2030], 2025가 정중앙
    expect(getDotX()).toBeCloseTo(230);

    rerender(
      <MarketDetailPanel
        {...defaultProps}
        market={{ ...market, currentSize: null }}
        detail={{ ...detail, series }}
      />
    );
    // market.currentSize가 없어도 오늘 기준 레이아웃은 그대로다
    expect(getDotX()).toBeCloseTo(230);

    vi.useRealTimers();
  });

  it('가장 미래 연도가 series의 마지막 값이면 도메인 오른쪽 끝에 위치하고, 그 구간은 점선으로 그려진다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-01-01'));

    const series = [
      { year: 2026, value: 180.12, unit: 'USD_BILLION' as const },
      { year: 2034, value: 848.47, unit: 'USD_BILLION' as const },
    ];
    const { container } = render(
      <MarketDetailPanel {...defaultProps} detail={{ ...detail, series }} />
    );

    const lastDotX = Number(
      screen
        .getByRole('img', { name: /^2034년/ })
        .querySelector('circle')
        ?.getAttribute('cx')
    );
    expect(lastDotX).toBeCloseTo(421);
    expect(
      container.querySelector('path[stroke-dasharray="2 2"]')
    ).not.toBeNull();

    vi.useRealTimers();
  });
});
