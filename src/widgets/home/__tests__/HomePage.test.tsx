import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { HomePage } from '@/widgets/home/HomePage';

// SeedWatchList가 useNavigate로 /seed-pool 이동을 시도하므로 RouterProvider 컨텍스트가,
// HomePage가 useDashboardSummary(useQuery)로 데이터를 가져오므로 QueryClientProvider 컨텍스트가 필요하다
function renderHomePage() {
  const rootRoute = createRootRoute({ component: HomePage });
  const seedPoolRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/seed-pool',
    component: () => <div>seed-pool page</div>,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([seedPoolRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

describe('HomePage', () => {
  beforeEach(() => {
    // useLastVisitDate가 localStorage를 읽으므로 첫 방문 상태로 고정
    localStorage.clear();
  });

  it('HomeGreeting에 API 데이터가 전달되어 방문 문구와 첫 방문일이 렌더된다', async () => {
    vi.setSystemTime(new Date('2026-09-16T00:00:00'));

    renderHomePage();

    // summary mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText(
        '지난 방문 이후 새롭게 주목할 시드가 6개 있습니다.',
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();
    expect(screen.getByText('마지막 방문: 2026-09-16')).toBeInTheDocument();

    vi.useRealTimers();
  });

  it('WeeklySummary에 목 데이터가 전달되어 인사이트 제목과 Signal 배지 3종이 렌더된다', async () => {
    renderHomePage();

    // summary mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('이번 주 동향', {}, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(screen.getByText('신규 Signal')).toBeInTheDocument();
    expect(screen.getByText('급상승 Signal')).toBeInTheDocument();
    expect(screen.getByText('고득점 Signal')).toBeInTheDocument();
  });

  it('SeedWatchList에 목 데이터 4개 항목이 전달되어 렌더된다', async () => {
    renderHomePage();

    // top-signals mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('주목할 시드', {}, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(
      await screen.findAllByText(
        '반려동물 털 전용 캡슐 청소기',
        {},
        { timeout: 3000 }
      )
    ).toHaveLength(4);
  });

  it('TopRanking에 목 데이터가 전달되어 제목·탭 라벨·초기 탭 항목이 렌더된다', async () => {
    renderHomePage();

    // rankings mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('주요 순위', {}, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /주요 제품/ })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /주요 키워드/ })
    ).toBeInTheDocument();
    expect(screen.getByText('건조기')).toBeInTheDocument();
  });

  it('CumulativeTrend가 기본 기간(주간)으로 목 데이터를 가져와 렌더된다', async () => {
    renderHomePage();

    // trends mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByRole('button', { name: '주간' }, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(screen.getByText('8월 1째주')).toBeInTheDocument();
    expect(screen.getByText('8월 4째주')).toBeInTheDocument();
  });

  it('CategoryHeatmap에 목 데이터가 전달되어 카테고리와 채널이 렌더된다', async () => {
    renderHomePage();

    expect(
      await screen.findByText('카테고리 채널 히트맵', {}, { timeout: 3000 })
    ).toBeInTheDocument();
    expect(screen.getByText('Care')).toBeInTheDocument();
    expect(screen.getAllByText('와디즈')).toHaveLength(6);
  });

  it('CumulativeTrend 기간 단위를 변경하면 HomePage가 관리하는 state가 트리거 라벨에 반영된다', async () => {
    const user = userEvent.setup();
    renderHomePage();

    const periodTrigger = await screen.findByRole(
      'button',
      { name: '주간' },
      { timeout: 3000 }
    );
    await user.click(periodTrigger);
    await user.click(screen.getByRole('menuitem', { name: '일간' }));

    expect(
      await screen.findByRole('button', { name: '일간' }, { timeout: 3000 })
    ).toBeInTheDocument();
  });
});
