import { render, screen } from '@testing-library/react';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { GlobalSideNav } from '@/components/layout/GlobalSideNav';

function renderSideNavAt(initialPath: string) {
  const rootRoute = createRootRoute({
    component: () => <GlobalSideNav />,
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });
  const seedPoolRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/seed-pool',
    component: () => null,
  });
  const insightRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/insight',
    component: () => null,
  });
  const routeTree = rootRoute.addChildren([
    indexRoute,
    seedPoolRoute,
    insightRoute,
  ]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('GlobalSideNav', () => {
  it('Home, Seed Pool, Insight 링크가 올바른 href로 렌더된다', async () => {
    renderSideNavAt('/');

    expect(await screen.findByRole('link', { name: 'Home' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByRole('link', { name: 'Seed Pool' })).toHaveAttribute(
      'href',
      '/seed-pool'
    );
    expect(screen.getByRole('link', { name: 'Insight' })).toHaveAttribute(
      'href',
      '/insight'
    );
  });

  it('인덱스 라우트에서는 Home 링크만 active로 표시된다', async () => {
    renderSideNavAt('/');

    expect(await screen.findByRole('link', { name: 'Home' })).toHaveClass(
      'bg-gray-100',
      'text-gray-900'
    );
    expect(screen.getByRole('link', { name: 'Seed Pool' })).not.toHaveClass(
      'bg-gray-100'
    );
    expect(screen.getByRole('link', { name: 'Insight' })).not.toHaveClass(
      'bg-gray-100'
    );
  });

  it('/seed-pool에서는 Seed Pool 링크만 active로 표시된다', async () => {
    renderSideNavAt('/seed-pool');

    expect(await screen.findByRole('link', { name: 'Seed Pool' })).toHaveClass(
      'bg-gray-100',
      'text-gray-900'
    );
    expect(screen.getByRole('link', { name: 'Home' })).not.toHaveClass(
      'bg-gray-100'
    );
    expect(screen.getByRole('link', { name: 'Insight' })).not.toHaveClass(
      'bg-gray-100'
    );
  });
});
