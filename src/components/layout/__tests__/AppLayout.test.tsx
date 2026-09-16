import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, waitFor } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuthStore } from '@/stores/authStore';

const LOGGED_IN_STATE = {
  accessToken: 'existing-access-token',
  refreshToken: 'existing-refresh-token',
  user: {
    id: 1,
    lgUserId: 'palgam@gmail.com',
    name: '박도현',
    businessDivision: 'LIVING_SOLUTION' as const,
  },
  autoLogin: true,
};

function renderAppLayout() {
  const rootRoute = createRootRoute({ component: AppLayout });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => null,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });
  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false }, mutations: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}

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

    const queryClient = new QueryClient({
      defaultOptions: { queries: { retry: false } },
    });
    render(
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    );

    expect(
      await screen.findByRole('link', { name: 'Seed Pool' })
    ).toBeInTheDocument();
    expect(screen.getByText('Seed Pool Content')).toBeInTheDocument();
  });

  it('사업부 변경 서브메뉴에서 옵션을 클릭하면 useUpdateDepartment가 호출되어 authStore.user.businessDivision이 갱신된다', async () => {
    useAuthStore.setState(LOGGED_IN_STATE);
    const userEventInstance = userEvent.setup();
    renderAppLayout();

    await userEventInstance.click(await screen.findByRole('button'));
    await userEventInstance.click(
      screen.getByRole('button', { name: /사업부 변경/ })
    );
    await userEventInstance.click(screen.getByText('키친솔루션사업부'));

    await waitFor(() =>
      expect(useAuthStore.getState().user?.businessDivision).toBe(
        'KITCHEN_SOLUTION'
      )
    );
  });
});
