import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  CumulativeTrend,
  type CumulativeTrendDataPoint,
  type CumulativeTrendProps,
} from '@/widgets/home/CumulativeTrend';

function makePoint(label: string, count: number): CumulativeTrendDataPoint {
  return {
    label,
    values: {
      KITCHEN_SOLUTION: count,
      LIVING_SOLUTION: count + 1,
      BUILTIN_COOKING: count + 2,
      COMPONENT_SOLUTION: count + 3,
    },
  };
}

const WEEKLY_DATA = [
  makePoint('8월 1째주', 2),
  makePoint('8월 2째주', 6),
  makePoint('8월 3째주', 4),
  makePoint('8월 4째주', 9),
];

const DAILY_DATA = [10, 11, 12, 13, 14, 15, 16].map((day, index) =>
  makePoint(`9월 ${day}일`, index + 1)
);

function renderCumulativeTrend(props?: Partial<CumulativeTrendProps>) {
  return render(
    <CumulativeTrend
      weeklyData={WEEKLY_DATA}
      dailyData={DAILY_DATA}
      {...props}
    />
  );
}

describe('CumulativeTrend', () => {
  it('고정 헤더 문구가 렌더된다', () => {
    renderCumulativeTrend();

    expect(screen.getByText('누적 추이')).toBeInTheDocument();
    expect(
      screen.getByText('최근 4주간 카테고리별 신규 급상승 시드 수')
    ).toBeInTheDocument();
  });

  it("초기 렌더 시 트리거 라벨 '주간'/'전체 사업'과 주간 기간 라벨 4개가 표시된다", () => {
    renderCumulativeTrend();

    expect(screen.getByText('8월 1째주')).toBeInTheDocument();
    expect(screen.getByText('8월 2째주')).toBeInTheDocument();
    expect(screen.getByText('8월 3째주')).toBeInTheDocument();
    expect(screen.getByText('8월 4째주')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '주간' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '전체 사업' })
    ).toBeInTheDocument();
  });

  it('isLoading이 true이면 스켈레톤이 렌더되고 본문은 렌더되지 않는다', () => {
    renderCumulativeTrend({ isLoading: true });

    expect(screen.queryByText('누적 추이')).not.toBeInTheDocument();
    expect(screen.queryByText('8월 1째주')).not.toBeInTheDocument();
  });

  it('사업부 트리거 클릭 시 전체 사업+4개 사업 항목이 노출된다', async () => {
    const user = userEvent.setup();
    renderCumulativeTrend();

    await user.click(screen.getByRole('button', { name: '전체 사업' }));

    expect(
      screen.getByRole('menuitem', { name: '전체 사업' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '키친솔루션사업부' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '리빙솔루션사업부' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '빌트인/쿠킹사업부' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '부품솔루션사업부' })
    ).toBeInTheDocument();
  });

  it('마운트 직후 점들이 바닥(y=246)에서 시작해 실제 y값으로 올라간다', async () => {
    const { container } = renderCumulativeTrend();

    const getCys = () =>
      Array.from(container.querySelectorAll('circle')).map((circle) =>
        Number(circle.getAttribute('cy'))
      );

    expect(getCys().every((cy) => cy > 200)).toBe(true);
    await waitFor(() => expect(Math.min(...getCys())).toBeLessThan(200), {
      timeout: 3000,
    });
  }, 10000);

  it("기간 트리거에서 '일간'을 선택하면 전달받은 일간 데이터의 축 라벨 7개로 바뀐다", async () => {
    const user = userEvent.setup();
    renderCumulativeTrend();

    await user.click(screen.getByRole('button', { name: '주간' }));
    await user.click(screen.getByRole('menuitem', { name: '일간' }));

    expect(screen.getAllByText(/^\d+월 \d+일$/)).toHaveLength(7);
    expect(screen.getByText('9월 16일')).toBeInTheDocument();
    expect(screen.queryByText('8월 1째주')).not.toBeInTheDocument();
  });

  it("사업부에서 '키친솔루션사업부'를 선택하면 트리거 라벨이 바뀌고 line path가 4개에서 1개로 줄어든다", async () => {
    const user = userEvent.setup();
    const { container } = renderCumulativeTrend();

    expect(container.querySelectorAll('path[fill="none"]')).toHaveLength(4);

    await user.click(screen.getByRole('button', { name: '전체 사업' }));
    await user.click(
      screen.getByRole('menuitem', { name: '키친솔루션사업부' })
    );

    expect(
      screen.getByRole('button', { name: '키친솔루션사업부' })
    ).toBeInTheDocument();
    expect(container.querySelectorAll('path[fill="none"]')).toHaveLength(1);
  });

  it('className prop 전달 시 최상위 컨테이너에 해당 클래스가 포함된다', () => {
    const { container } = renderCumulativeTrend({ className: 'custom-class' });

    expect(container.firstChild).toHaveClass('custom-class');
  });
});
