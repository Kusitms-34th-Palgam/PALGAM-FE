import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import type { MarketSize } from '@/types/blocks/blockDetail';
import { MarketSizeChart } from '@/widgets/seed-pool/MarketSizeChart';

const usd = (year: number, value: number): MarketSize => ({
  year,
  value,
  unit: 'USD_BILLION',
});

const SERIES = [
  usd(2022, 1.18),
  usd(2024, 1.33),
  usd(2025, 1.5),
  usd(2028, 2.477),
];

const getPoint = (year: number) =>
  screen.getByRole('img', { name: new RegExp(`^${year}년`) });

// 그룹 안 첫 circle이 실제 점(두 번째는 hover 판정용 투명 원)
const getDotX = (year: number) =>
  Number(getPoint(year).querySelector('circle')?.getAttribute('cx'));

describe('MarketSizeChart', () => {
  it('series가 빈 배열이면 안내 문구를 표시하고 SVG는 그리지 않는다', () => {
    const { container } = render(
      <MarketSizeChart series={[]} currentYear={2025} />
    );

    expect(screen.getByText('시장규모 데이터가 없습니다')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeNull();
  });

  it('점 표기는 USD_BILLION 0.62는 "$0.6B"(1 미만이어도 B 유지), 1.5는 "$1.5B", 억원 1500은 "1500억원"이다', () => {
    render(
      <MarketSizeChart
        series={[
          usd(2024, 0.62),
          usd(2025, 1.5),
          { year: 2026, value: 1500, unit: '억원' },
        ]}
        currentYear={2025}
      />
    );

    expect(getPoint(2024)).toHaveAccessibleName('2024년 $0.6B');
    expect(getPoint(2025)).toHaveAccessibleName('2025년 $1.5B');
    expect(getPoint(2026)).toHaveAccessibleName('2026년 1500억원');
  });

  it('모든 점의 연도가 x축 라벨로 표시된다', () => {
    render(<MarketSizeChart series={SERIES} currentYear={2025} />);

    ['2022', '2024', '2025', '2028'].forEach((year) => {
      expect(screen.getByText(year)).toBeInTheDocument();
    });
  });

  it('툴팁은 점에 hover할 때만 나타나고 벗어나면 사라진다', async () => {
    const user = userEvent.setup();
    render(<MarketSizeChart series={SERIES} currentYear={2025} />);
    expect(screen.queryByText('$1.5B')).not.toBeInTheDocument();

    await user.hover(getPoint(2025));
    expect(screen.getByText('$1.5B')).toBeInTheDocument();

    await user.unhover(getPoint(2025));
    expect(screen.queryByText('$1.5B')).not.toBeInTheDocument();
  });

  it('다른 점으로 hover를 옮기면 그 점의 시장규모 툴팁으로 바뀐다', async () => {
    const user = userEvent.setup();
    render(<MarketSizeChart series={SERIES} currentYear={2025} />);

    await user.hover(getPoint(2025));
    await user.hover(getPoint(2024));

    expect(screen.getByText('$1.3B')).toBeInTheDocument();
    expect(screen.queryByText('$1.5B')).not.toBeInTheDocument();
  });

  it('과거 점이 있으면 현재 연도가 정중앙(230)에 오고 양끝은 39·421이다', () => {
    render(<MarketSizeChart series={SERIES} currentYear={2025} />);

    expect(getDotX(2022)).toBeCloseTo(39);
    expect(getDotX(2025)).toBeCloseTo(230);
    expect(getDotX(2028)).toBeCloseTo(421);
  });

  it('미래가 과거보다 멀어도 현재는 정중앙이고 범위가 좌우 대칭으로 넓어진다', () => {
    render(
      <MarketSizeChart
        series={[usd(2024, 1330), usd(2025, 1500), usd(2030, 3000)]}
        currentYear={2025}
      />
    );

    // 범위 [2020, 2030]
    expect(getDotX(2025)).toBeCloseTo(230);
    expect(getDotX(2030)).toBeCloseTo(421);
    expect(getDotX(2024)).toBeCloseTo(191.8);
  });

  it('과거 점이 없으면 현재 연도가 왼쪽 끝(39)에 오고 미래만 오른쪽에 그려진다', () => {
    render(
      <MarketSizeChart
        series={[usd(2025, 1500), usd(2027, 2000), usd(2030, 3000)]}
        currentYear={2025}
      />
    );

    expect(getDotX(2025)).toBeCloseTo(39);
    expect(getDotX(2027)).toBeCloseTo(191.8);
    expect(getDotX(2030)).toBeCloseTo(421);
  });

  it('currentYear가 null이면 series 전체 범위를 채우고 점선 구간은 그리지 않는다', () => {
    const { container } = render(
      <MarketSizeChart
        series={[usd(2022, 1180), usd(2024, 1330), usd(2030, 3000)]}
        currentYear={null}
      />
    );

    expect(getDotX(2022)).toBeCloseTo(39);
    expect(getDotX(2030)).toBeCloseTo(421);
    expect(container.querySelector('path[stroke-dasharray="2 2"]')).toBeNull();
  });

  it('현재까지는 실선, 현재부터 미래까지는 점선으로 나뉜다', () => {
    const { container } = render(
      <MarketSizeChart series={SERIES} currentYear={2025} />
    );

    const solid = container.querySelector(
      'path.stroke-foreground-primary:not([stroke-dasharray])'
    );
    const dotted = container.querySelector('path[stroke-dasharray="2 2"]');

    expect(solid?.getAttribute('d')).toMatch(/^M39 .*L230 [\d.]+$/);
    expect(dotted?.getAttribute('d')).toMatch(/^M230 .*L421 [\d.]+$/);
  });

  it('점이 1개뿐이어도 에러 없이 왼쪽 끝(39)에 그려진다', () => {
    render(<MarketSizeChart series={[usd(2025, 1500)]} currentYear={2025} />);

    expect(getDotX(2025)).toBeCloseTo(39);
  });
});
