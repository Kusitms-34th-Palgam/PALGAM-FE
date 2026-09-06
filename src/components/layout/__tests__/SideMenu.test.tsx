import type { ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { SideMenu } from '@/components/layout/SideMenu';

type SideMenuProps = ComponentProps<typeof SideMenu>;

function renderSideMenu(props: SideMenuProps) {
  const rootRoute = createRootRoute({
    component: () => <SideMenu {...props} />,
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
  const router = createRouter({
    routeTree: rootRoute.addChildren([indexRoute, seedPoolRoute]),
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('SideMenu', () => {
  it('Home 링크가 "/" 경로로 렌더된다', async () => {
    renderSideMenu({ userName: '김철수' });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('Seed Pool 링크가 "/seed-pool" 경로로 렌더된다', async () => {
    renderSideMenu({ userName: '김철수' });

    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(seedPoolLink).toHaveAttribute('href', '/seed-pool');
  });

  it('userName의 첫 글자가 대문자로 Profile에 렌더된다', async () => {
    renderSideMenu({ userName: 'kim' });

    expect(await screen.findByText('K')).toBeInTheDocument();
  });

  it('homeBadgeDot·seedPoolBadgeDot을 생략하면 어느 링크에도 뱃지 dot이 렌더되지 않는다', async () => {
    renderSideMenu({ userName: '김철수' });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(homeLink.querySelector('span')).not.toBeInTheDocument();
    expect(seedPoolLink.querySelector('span')).not.toBeInTheDocument();
  });

  it('homeBadgeDot=true면 Home 링크에만 뱃지 dot이 렌더된다', async () => {
    renderSideMenu({ userName: '김철수', homeBadgeDot: true });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(homeLink.querySelector('span')).toBeInTheDocument();
    expect(seedPoolLink.querySelector('span')).not.toBeInTheDocument();
  });

  it('seedPoolBadgeDot=true면 Seed Pool 링크에만 뱃지 dot이 렌더된다', async () => {
    renderSideMenu({ userName: '김철수', seedPoolBadgeDot: true });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(homeLink.querySelector('span')).not.toBeInTheDocument();
    expect(seedPoolLink.querySelector('span')).toBeInTheDocument();
  });

  it('userName이 빈 문자열이어도 크래시 없이 렌더된다', async () => {
    renderSideMenu({ userName: '' });

    expect(
      await screen.findByRole('link', { name: 'Home' })
    ).toBeInTheDocument();
  });
});
