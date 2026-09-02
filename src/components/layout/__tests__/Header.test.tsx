import { render, screen } from '@testing-library/react';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { Header } from '@/components/layout/Header';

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
});
