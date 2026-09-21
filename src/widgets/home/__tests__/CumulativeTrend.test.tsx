import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CumulativeTrend } from '@/widgets/home/CumulativeTrend';

// CumulativeTrend가 useCumulativeTrend(useQuery)로 데이터를 가져오므로 QueryClientProvider 컨텍스트가 필요하다
function renderCumulativeTrend(props?: { className?: string }) {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <CumulativeTrend {...props} />
    </QueryClientProvider>
  );
}

describe('CumulativeTrend', () => {
  it('고정 헤더 문구가 렌더된다', async () => {
    renderCumulativeTrend();

    // trends mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(await screen.findByText('8월 1째주', {}, { timeout: 3000 }));
    expect(screen.getByText('누적 추이')).toBeInTheDocument();
    expect(
      screen.getByText('최근 4주간 카테고리별 신규 급상승 시드 수')
    ).toBeInTheDocument();
  });

  it("초기 렌더 시 트리거 라벨 '주간'/'전체 사업'과 WEEKLY 기간 라벨 4개가 표시된다", async () => {
    renderCumulativeTrend();

    expect(
      await screen.findByText('8월 1째주', {}, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(screen.getByText('8월 2째주')).toBeInTheDocument();
    expect(screen.getByText('8월 3째주')).toBeInTheDocument();
    expect(screen.getByText('8월 4째주')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '주간' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '전체 사업' })
    ).toBeInTheDocument();
  });

  it('사업부 트리거 클릭 시 전체 사업+4개 사업 항목이 노출된다', async () => {
    const user = userEvent.setup();
    renderCumulativeTrend();

    await screen.findByText('8월 1째주', {}, { timeout: 3000 });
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

  // 가짜 타이머 테스트 뒤에서는 motion 프레임 루프가 멈춰 애니메이션이 진행되지 않으므로 그보다 앞에 둔다
  it('마운트 직후 점들이 바닥(y=246)에서 시작해 실제 y값으로 올라간다', async () => {
    const { container } = renderCumulativeTrend();

    await screen.findByText('8월 1째주', {}, { timeout: 3000 });
    const getCys = () =>
      Array.from(container.querySelectorAll('circle')).map((circle) =>
        Number(circle.getAttribute('cy'))
      );

    expect(getCys().every((cy) => cy > 200)).toBe(true);
    await waitFor(() => expect(Math.min(...getCys())).toBeLessThan(200), {
      timeout: 3000,
    });
  }, 10000);

  it("기간 트리거에서 '일간'을 선택하면 오늘을 포함한 7개의 축 라벨이 표시된다", async () => {
    // shouldAdvanceTime: userEvent 클릭·MSW 응답까지 함께 멈추지 않도록 실제 시간 흐름은 유지한 채 Date만 고정
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date('2026-09-16'));

    try {
      const user = userEvent.setup();
      renderCumulativeTrend();

      await screen.findByText('8월 1째주', {}, { timeout: 3000 });
      await user.click(screen.getByRole('button', { name: '주간' }));
      await user.click(screen.getByRole('menuitem', { name: '일간' }));

      const dailyLabels = await screen.findAllByText(
        /^\d+월 \d+일$/,
        {},
        { timeout: 3000 }
      );
      expect(dailyLabels).toHaveLength(7);
      expect(screen.getByText('9월 16일')).toBeInTheDocument();
    } finally {
      vi.useRealTimers();
    }
  });

  it("사업부에서 '키친솔루션사업부'를 선택하면 트리거 라벨이 바뀌고 line path가 4개에서 1개로 줄어든다", async () => {
    const user = userEvent.setup();
    const { container } = renderCumulativeTrend();

    await screen.findByText('8월 1째주', {}, { timeout: 3000 });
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

  it('className prop 전달 시 최상위 컨테이너에 해당 클래스가 포함된다', async () => {
    const { container } = renderCumulativeTrend({ className: 'custom-class' });

    await screen.findByText('8월 1째주', {}, { timeout: 3000 });
    expect(container.firstChild).toHaveClass('custom-class');
  });
});
