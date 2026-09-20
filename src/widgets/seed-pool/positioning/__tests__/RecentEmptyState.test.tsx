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
import { RecentEmptyState } from '@/widgets/seed-pool/positioning/RecentEmptyState';

function renderRecentEmptyState(
  props: Partial<React.ComponentProps<typeof RecentEmptyState>> = {}
) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <RecentEmptyState signalPath="/seed-pool" {...props} />,
  });
  const seedPoolRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/seed-pool',
    component: () => <div>시드풀 페이지</div>,
  });
  const routeTree = rootRoute.addChildren([indexRoute, seedPoolRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('RecentEmptyState', () => {
  it('기본 렌더 시 아이콘·제목·본문·"시그널 확인하기" 버튼이 보인다', async () => {
    const { container } = renderRecentEmptyState();

    expect(
      await screen.findByText('시드풀에서 더 확인해 볼까요?')
    ).toBeInTheDocument();
    expect(container.textContent).toContain('최근 본 블럭이 없습니다.');
    expect(
      screen.getByRole('button', { name: '시그널 확인하기' })
    ).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('"시그널 확인하기" 클릭 시 signalPath로 이동한다', async () => {
    const user = userEvent.setup();
    renderRecentEmptyState({ signalPath: '/seed-pool' });

    await user.click(
      await screen.findByRole('button', { name: '시그널 확인하기' })
    );

    expect(await screen.findByText('시드풀 페이지')).toBeInTheDocument();
  });
});
