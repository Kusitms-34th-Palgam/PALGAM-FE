import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { Header } from '@/components/layout/Header';

function renderAtPath(
  path: string,
  props: React.ComponentProps<typeof Header> = {}
) {
  const rootRoute = createRootRoute();
  const route = createRoute({
    getParentRoute: () => rootRoute,
    path,
    staticData: { title: 'Some Title' },
    component: () => <Header {...props} />,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([route]),
    history: createMemoryHistory({ initialEntries: [path] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('Header', () => {
  it('매칭된 라우트의 staticData title을 h1에 렌더한다', async () => {
    const rootRoute = createRootRoute();
    const indexRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '/',
      staticData: { title: 'Some Title' },
      component: () => <Header />,
    });
    const router = createRouter({
      routeTree: rootRoute.addChildren([indexRoute]),
      history: createMemoryHistory({ initialEntries: ['/'] }),
    });

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Some Title' })
    ).toBeInTheDocument();
  });

  it('매칭된 라우트에 staticData title이 없으면 빈 h1을 렌더한다', async () => {
    const rootRoute = createRootRoute();
    const indexRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '/',
      component: () => <Header />,
    });
    const router = createRouter({
      routeTree: rootRoute.addChildren([indexRoute]),
      history: createMemoryHistory({ initialEntries: ['/'] }),
    });

    render(<RouterProvider router={router} />);

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).toHaveTextContent('');
  });

  it('/seed-pool 경로가 아니면 새로고침 버튼·검색창·개수가 렌더되지 않는다', async () => {
    renderAtPath('/');

    await screen.findByRole('heading', { level: 1 });
    expect(
      screen.queryByRole('button', { name: '새로고침' })
    ).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText('신호검색')).not.toBeInTheDocument();
    expect(screen.queryByText(/개$/)).not.toBeInTheDocument();
  });

  it('/seed-pool 경로면 새로고침 버튼·검색창·seedCount가 렌더된다', async () => {
    renderAtPath('/seed-pool', { seedCount: 12 });

    await screen.findByRole('heading', { level: 1 });
    expect(
      screen.getByRole('button', { name: '새로고침' })
    ).toBeInTheDocument();
    expect(screen.getByPlaceholderText('신호검색')).toBeInTheDocument();
    expect(screen.getByText('· 12개')).toBeInTheDocument();
  });

  it('새로고침 버튼 클릭 시 onReloadClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleReloadClick = vi.fn();
    renderAtPath('/seed-pool', { onReloadClick: handleReloadClick });
    await screen.findByRole('heading', { level: 1 });

    await user.click(screen.getByRole('button', { name: '새로고침' }));

    expect(handleReloadClick).toHaveBeenCalledTimes(1);
  });

  it('검색창에 입력하면 onSearchChange가 입력값과 함께 호출된다', async () => {
    const user = userEvent.setup();
    const handleSearchChange = vi.fn();
    renderAtPath('/seed-pool', { onSearchChange: handleSearchChange });
    await screen.findByRole('heading', { level: 1 });

    await user.type(screen.getByPlaceholderText('신호검색'), 'AI');

    expect(handleSearchChange).toHaveBeenLastCalledWith('AI');
  });

  it('접속자 더미 아바타 3명이 렌더된다', async () => {
    renderAtPath('/seed-pool');

    await screen.findByRole('heading', { level: 1 });
    expect(screen.getByText('김')).toBeInTheDocument();
    expect(screen.getByText('이')).toBeInTheDocument();
    expect(screen.getByText('박')).toBeInTheDocument();
  });
});
