import { render, screen } from '@testing-library/react';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { AppLayout } from '@/components/layout/AppLayout';

describe('AppLayout', () => {
  it('SideMenu와 라우팅된 Outlet 콘텐츠를 함께 렌더한다', async () => {
    const rootRoute = createRootRoute({ component: AppLayout });
    const seedPoolRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '/seed-pool',
      component: () => <div>Seed Pool Content</div>,
    });
    const insightRoute = createRoute({
      getParentRoute: () => rootRoute,
      path: '/insight',
      component: () => null,
    });
    const router = createRouter({
      routeTree: rootRoute.addChildren([seedPoolRoute, insightRoute]),
      history: createMemoryHistory({ initialEntries: ['/seed-pool'] }),
    });

    render(<RouterProvider router={router} />);

    expect(
      await screen.findByRole('link', { name: 'Seed Pool' })
    ).toBeInTheDocument();
    expect(screen.getByText('Seed Pool Content')).toBeInTheDocument();
  });
});
