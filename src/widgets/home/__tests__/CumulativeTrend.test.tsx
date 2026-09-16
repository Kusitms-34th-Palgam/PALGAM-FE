import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  CumulativeTrend,
  type CumulativeTrendDataPoint,
} from '@/widgets/home/CumulativeTrend';

const data: CumulativeTrendDataPoint[] = [
  {
    label: '1주차',
    values: { FUTURE: 10, INNOVATION: 20, EXPANSION: 5, STABLE: 15 },
  },
  {
    label: '2주차',
    values: { FUTURE: 30, INNOVATION: 10, EXPANSION: 25, STABLE: 5 },
  },
];

describe('CumulativeTrend', () => {
  it('고정 헤더 문구가 렌더된다', () => {
    render(
      <CumulativeTrend
        data={data}
        periodUnit="주간"
        onPeriodUnitChange={vi.fn()}
      />
    );

    expect(screen.getByText('누적 추이')).toBeInTheDocument();
    expect(
      screen.getByText('최근 4주간 카테고리별 신규 급상승 시드 수')
    ).toBeInTheDocument();
  });

  it('periodUnit prop이 왼쪽 MenuTrigger 라벨로 표시된다', () => {
    render(
      <CumulativeTrend
        data={data}
        periodUnit="월간"
        onPeriodUnitChange={vi.fn()}
      />
    );

    expect(screen.getByRole('button', { name: '월간' })).toBeInTheDocument();
  });

  it('오른쪽 MenuTrigger 초기 라벨은 "전체 사업"이고 클릭 시 전체 사업+4개 사업 항목이 노출된다', async () => {
    const user = userEvent.setup();
    render(
      <CumulativeTrend
        data={data}
        periodUnit="주간"
        onPeriodUnitChange={vi.fn()}
      />
    );

    await user.click(screen.getByRole('button', { name: '전체 사업' }));

    expect(
      screen.getByRole('menuitem', { name: '전체 사업' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '미래사업' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '혁신사업' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '확장사업' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '안정사업' })
    ).toBeInTheDocument();
  });

  it('data의 각 point.label이 하단에 렌더된다', () => {
    render(
      <CumulativeTrend
        data={data}
        periodUnit="주간"
        onPeriodUnitChange={vi.fn()}
      />
    );

    expect(screen.getByText('1주차')).toBeInTheDocument();
    expect(screen.getByText('2주차')).toBeInTheDocument();
  });

  it('왼쪽 MenuTrigger에서 "월간"을 선택하면 onPeriodUnitChange가 "월간" 인자로 호출된다', async () => {
    const user = userEvent.setup();
    const handlePeriodUnitChange = vi.fn();
    render(
      <CumulativeTrend
        data={data}
        periodUnit="주간"
        onPeriodUnitChange={handlePeriodUnitChange}
      />
    );

    await user.click(screen.getByRole('button', { name: '주간' }));
    await user.click(screen.getByRole('menuitem', { name: '월간' }));

    expect(handlePeriodUnitChange).toHaveBeenCalledExactlyOnceWith('월간');
  });

  it('오른쪽 MenuTrigger에서 특정 사업을 선택하면 트리거 라벨이 바뀌고 해당 사업 시리즈만 SVG에 남는다', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <CumulativeTrend
        data={data}
        periodUnit="주간"
        onPeriodUnitChange={vi.fn()}
      />
    );
    // 아이콘 svg(ChevronDownS)를 배제하기 위해 차트 svg(width=792)로 범위를 좁힌다.
    expect(container.querySelectorAll('svg[width="792"] path')).toHaveLength(8);

    await user.click(screen.getByRole('button', { name: '전체 사업' }));
    await user.click(screen.getByRole('menuitem', { name: '미래사업' }));

    expect(
      screen.getByRole('button', { name: '미래사업' })
    ).toBeInTheDocument();
    expect(container.querySelectorAll('svg[width="792"] path')).toHaveLength(2);
  });

  it('className prop 전달 시 최상위 컨테이너에 해당 클래스가 포함된다', () => {
    const { container } = render(
      <CumulativeTrend
        data={data}
        periodUnit="주간"
        onPeriodUnitChange={vi.fn()}
        className="custom-class"
      />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });

  it('data가 1개 포인트뿐이어도 크래시 없이 렌더된다', () => {
    const singlePointData: CumulativeTrendDataPoint[] = [
      {
        label: '1주차',
        values: { FUTURE: 10, INNOVATION: 20, EXPANSION: 5, STABLE: 15 },
      },
    ];

    expect(() =>
      render(
        <CumulativeTrend
          data={singlePointData}
          periodUnit="주간"
          onPeriodUnitChange={vi.fn()}
        />
      )
    ).not.toThrow();
    expect(screen.getByText('1주차')).toBeInTheDocument();
  });

  it('data가 빈 배열이어도 크래시 없이 렌더된다', () => {
    expect(() =>
      render(
        <CumulativeTrend
          data={[]}
          periodUnit="주간"
          onPeriodUnitChange={vi.fn()}
        />
      )
    ).not.toThrow();
    expect(screen.getByText('누적 추이')).toBeInTheDocument();
  });

  it('periodUnit이 "월간"이면 하단 라벨이 현재 달 기준 최근 N개월로 표시된다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 14)); // 2026-09-14

    render(
      <CumulativeTrend
        data={data}
        periodUnit="월간"
        onPeriodUnitChange={vi.fn()}
      />
    );

    expect(screen.getByText('8월')).toBeInTheDocument();
    expect(screen.getByText('9월')).toBeInTheDocument();

    vi.useRealTimers();
  });

  it('periodUnit이 "연간"이면 하단 라벨이 현재 연도 기준 최근 N개년으로 표시된다', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 8, 14)); // 2026-09-14

    render(
      <CumulativeTrend
        data={data}
        periodUnit="연간"
        onPeriodUnitChange={vi.fn()}
      />
    );

    expect(screen.getByText('2025년')).toBeInTheDocument();
    expect(screen.getByText('2026년')).toBeInTheDocument();

    vi.useRealTimers();
  });
});
