import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { SeedWatchList } from '@/widgets/home/SeedWatchList';
import type { SeedWatchListItem } from '@/widgets/home/SeedWatchList';

const items: SeedWatchListItem[] = [
  {
    rank: 1,
    title: 'AI 냉장고',
    property: '미래사업',
    score: 85,
    rankChangeCount: 2,
  },
  {
    rank: 2,
    title: '스마트 세탁기',
    property: '혁신사업',
    score: 72,
    rankChangeCount: 1,
  },
];

function renderSeedWatchListAt(
  initialPath: string,
  props: React.ComponentProps<typeof SeedWatchList>
) {
  const rootRoute = createRootRoute({
    component: () => (
      <>
        <SeedWatchList {...props} />
        <Outlet />
      </>
    ),
  });
  const seedPoolRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/seed-pool',
    component: () => <div>seed-pool page</div>,
  });
  const routeTree = rootRoute.addChildren([seedPoolRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('SeedWatchList', () => {
  it('타이틀과 세그먼트 컨트롤, 다음 버튼이 렌더된다', async () => {
    renderSeedWatchListAt('/', { items });

    expect(await screen.findByText('주목할 시드')).toBeInTheDocument();
    expect(screen.getByText('내 사업부')).toBeInTheDocument();
    expect(screen.getByText('전체 사업부')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '' })).toBeInTheDocument();
  });

  it('items 배열 개수만큼 RankingListItem이 렌더된다', async () => {
    renderSeedWatchListAt('/', { items });

    expect(await screen.findByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('스마트 세탁기')).toBeInTheDocument();
  });

  it('세그먼트를 전환해도 동일한 items가 그대로 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedWatchListAt('/', { items });

    await screen.findByText('AI 냉장고');
    await user.click(screen.getByText('전체 사업부'));

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('스마트 세탁기')).toBeInTheDocument();
  });

  it('다음 버튼 클릭 시 /seed-pool로 이동한다', async () => {
    const user = userEvent.setup();
    renderSeedWatchListAt('/', { items });

    await screen.findByText('주목할 시드');
    await user.click(screen.getByRole('button', { name: '' }));

    expect(await screen.findByText('seed-pool page')).toBeInTheDocument();
  });

  it('items가 빈 배열이면 목록이 렌더되지 않는다', async () => {
    renderSeedWatchListAt('/', { items: [] });

    await screen.findByText('주목할 시드');

    expect(screen.queryByText('AI 냉장고')).not.toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', async () => {
    renderSeedWatchListAt('/', { items, className: 'custom-class' });

    await screen.findByText('주목할 시드');

    expect(document.querySelector('.custom-class')).toBeInTheDocument();
    expect(document.querySelector('.custom-class')).toHaveClass(
      'rounded-[14px]'
    );
  });
});
