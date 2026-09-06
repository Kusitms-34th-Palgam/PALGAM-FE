import { render, screen } from '@testing-library/react';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { NavItem } from '@/components/NavItem';

function renderNavItemAt(
  initialPath: string,
  props: Omit<React.ComponentProps<typeof NavItem>, 'to'> & {
    to: '/' | '/seed-pool';
  }
) {
  const rootRoute = createRootRoute({
    component: () => <NavItem {...props} />,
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
  const routeTree = rootRoute.addChildren([indexRoute, seedPoolRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('NavItem', () => {
  it('기본 props로 렌더 시 aria-label이 적용된 링크에 icon과 href가 표시된다', async () => {
    renderNavItemAt('/', {
      to: '/seed-pool',
      icon: <span>icon</span>,
      ariaLabel: '홈',
    });

    const link = await screen.findByRole('link', { name: '홈' });

    expect(link).toHaveAttribute('href', '/seed-pool');
    expect(screen.getByText('icon')).toBeInTheDocument();
  });

  it('현재 경로와 일치하지 않으면 active 클래스가 적용되지 않는다', async () => {
    renderNavItemAt('/', {
      to: '/seed-pool',
      icon: <span>icon</span>,
      ariaLabel: '홈',
    });

    const link = await screen.findByRole('link', { name: '홈' });

    expect(link).not.toHaveClass('bg-background-secondary');
    expect(link).not.toHaveAttribute('aria-current');
  });

  it('현재 경로와 일치하면 aria-current="page"와 active 클래스가 적용된다', async () => {
    renderNavItemAt('/seed-pool', {
      to: '/seed-pool',
      icon: <span>icon</span>,
      ariaLabel: '홈',
    });

    const link = await screen.findByRole('link', { name: '홈' });

    expect(link).toHaveAttribute('aria-current', 'page');
    expect(link).toHaveClass('bg-background-secondary');
    expect(link).toHaveClass('text-foreground-primary');
  });

  it('badgeDot 생략 시 뱃지가 렌더되지 않는다', async () => {
    renderNavItemAt('/', {
      to: '/seed-pool',
      icon: <span>icon</span>,
      ariaLabel: '홈',
    });

    await screen.findByRole('link', { name: '홈' });

    expect(document.querySelector('.absolute')).not.toBeInTheDocument();
  });

  it('badgeDot=true일 때 뱃지가 렌더된다', async () => {
    renderNavItemAt('/', {
      to: '/seed-pool',
      icon: <span>icon</span>,
      ariaLabel: '홈',
      badgeDot: true,
    });

    await screen.findByRole('link', { name: '홈' });

    expect(document.querySelector('.absolute')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', async () => {
    renderNavItemAt('/', {
      to: '/seed-pool',
      icon: <span>icon</span>,
      ariaLabel: '홈',
      className: 'custom-class',
    });

    const link = await screen.findByRole('link', { name: '홈' });

    expect(link).toHaveClass('custom-class');
    expect(link).toHaveClass('rounded');
  });
});
