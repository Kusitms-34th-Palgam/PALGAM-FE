import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { CumulativeTrendShowcase } from '@/widgets/playground/CumulativeTrendShowcase';

// CumulativeTrend가 useCumulativeTrend(useQuery)로 데이터를 가져오므로 QueryClientProvider 컨텍스트가 필요하다
function renderShowcase() {
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  return render(
    <QueryClientProvider client={queryClient}>
      <CumulativeTrendShowcase />
    </QueryClientProvider>
  );
}

describe('CumulativeTrendShowcase', () => {
  it("초기 렌더 시 트리거 라벨 '주간'/'전체 사업'과 축 라벨 '8월 1째주'가 표시된다", async () => {
    renderShowcase();

    // trends mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('8월 1째주', {}, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '주간' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '전체 사업' })
    ).toBeInTheDocument();
  });

  it("기간 트리거에서 '일간'을 클릭하면 오늘을 포함한 7개의 축 라벨이 표시된다", async () => {
    // shouldAdvanceTime: userEvent 클릭·MSW 응답까지 함께 멈추지 않도록 실제 시간 흐름은 유지한 채 Date만 고정
    vi.useFakeTimers({ shouldAdvanceTime: true });
    vi.setSystemTime(new Date('2026-09-16'));

    try {
      const user = userEvent.setup();
      renderShowcase();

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

  it("사업부 트리거에서 '키친솔루션사업부'를 클릭하면 재요청 없이 line path가 4개에서 1개로 줄어든다", async () => {
    const user = userEvent.setup();
    const { container } = renderShowcase();

    await screen.findByText('8월 1째주', {}, { timeout: 3000 });
    expect(container.querySelectorAll('path[fill="none"]')).toHaveLength(4);

    await user.click(screen.getByRole('button', { name: '전체 사업' }));
    await user.click(
      screen.getByRole('menuitem', { name: '키친솔루션사업부' })
    );

    expect(container.querySelectorAll('path[fill="none"]')).toHaveLength(1);
  });
});
