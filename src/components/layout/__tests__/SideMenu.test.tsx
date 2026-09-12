import type { ComponentProps } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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
    renderSideMenu({ userName: '김철수', department: '키친솔루션사업부' });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    expect(homeLink).toHaveAttribute('href', '/');
  });

  it('Seed Pool 링크가 "/seed-pool" 경로로 렌더된다', async () => {
    renderSideMenu({ userName: '김철수', department: '키친솔루션사업부' });

    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(seedPoolLink).toHaveAttribute('href', '/seed-pool');
  });

  it('userName의 첫 글자가 대문자로 Profile에 렌더된다', async () => {
    renderSideMenu({ userName: 'kim', department: '키친솔루션사업부' });

    expect(await screen.findByText('K')).toBeInTheDocument();
  });

  it('homeBadgeDot·seedPoolBadgeDot을 생략하면 어느 링크에도 뱃지 dot이 렌더되지 않는다', async () => {
    renderSideMenu({ userName: '김철수', department: '키친솔루션사업부' });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(homeLink.querySelector('span')).not.toBeInTheDocument();
    expect(seedPoolLink.querySelector('span')).not.toBeInTheDocument();
  });

  it('homeBadgeDot=true면 Home 링크에만 뱃지 dot이 렌더된다', async () => {
    renderSideMenu({
      userName: '김철수',
      department: '키친솔루션사업부',
      homeBadgeDot: true,
    });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(homeLink.querySelector('span')).toBeInTheDocument();
    expect(seedPoolLink.querySelector('span')).not.toBeInTheDocument();
  });

  it('seedPoolBadgeDot=true면 Seed Pool 링크에만 뱃지 dot이 렌더된다', async () => {
    renderSideMenu({
      userName: '김철수',
      department: '키친솔루션사업부',
      seedPoolBadgeDot: true,
    });

    const homeLink = await screen.findByRole('link', { name: 'Home' });
    const seedPoolLink = await screen.findByRole('link', { name: 'Seed Pool' });
    expect(homeLink.querySelector('span')).not.toBeInTheDocument();
    expect(seedPoolLink.querySelector('span')).toBeInTheDocument();
  });

  it('userName이 빈 문자열이어도 크래시 없이 렌더된다', async () => {
    renderSideMenu({ userName: '', department: '키친솔루션사업부' });

    expect(
      await screen.findByRole('link', { name: 'Home' })
    ).toBeInTheDocument();
  });

  it('초기 렌더 시 팝오버가 보이지 않는다', async () => {
    renderSideMenu({ userName: '김철수', department: '키친솔루션사업부' });

    await screen.findByRole('link', { name: 'Home' });
    expect(screen.queryByText('로그아웃')).not.toBeInTheDocument();
  });

  it('아바타 버튼을 클릭하면 팝오버가 나타난다', async () => {
    const user = userEvent.setup();
    renderSideMenu({ userName: '김철수', department: '키친솔루션사업부' });

    const avatarButton = await screen.findByRole('button');
    await user.click(avatarButton);

    expect(await screen.findByText('로그아웃')).toBeInTheDocument();
  });

  it('팝오버가 열린 상태에서 바깥 영역을 클릭하면 팝오버가 사라진다', async () => {
    const user = userEvent.setup();
    renderSideMenu({ userName: '김철수', department: '키친솔루션사업부' });

    const avatarButton = await screen.findByRole('button');
    await user.click(avatarButton);
    expect(await screen.findByText('로그아웃')).toBeInTheDocument();

    await user.click(document.body);

    expect(screen.queryByText('로그아웃')).not.toBeInTheDocument();
  });

  it('팝오버가 열린 상태에서 아바타 버튼을 다시 클릭하면 팝오버가 사라진다', async () => {
    const user = userEvent.setup();
    renderSideMenu({ userName: '김철수', department: '키친솔루션사업부' });

    const avatarButton = await screen.findByRole('button');
    await user.click(avatarButton);
    expect(await screen.findByText('로그아웃')).toBeInTheDocument();

    await user.click(avatarButton);

    expect(screen.queryByText('로그아웃')).not.toBeInTheDocument();
  });
});
