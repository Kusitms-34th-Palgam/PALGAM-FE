import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { SeedPoolPage } from '@/widgets/seed-pool/SeedPoolPage';

function getCheckboxByLabel(label: string) {
  return screen.getByRole('checkbox', { name: label });
}

// Header가 useMatches로 현재 라우트를 읽으므로 RouterProvider 컨텍스트가 필요하다
function renderSeedPoolPage() {
  const rootRoute = createRootRoute();
  const seedPoolRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/seed-pool',
    staticData: { title: '트렌드 맵 — 신호 탐색' },
    component: SeedPoolPage,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([seedPoolRoute]),
    history: createMemoryHistory({ initialEntries: ['/seed-pool'] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('SeedPoolPage', () => {
  it('기본 렌더 시 SideFilter의 사업부 항목과 BottomBar의 BubbleView 아이템이 함께 렌더된다', async () => {
    renderSeedPoolPage();

    expect(await screen.findByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('포지셔닝 맵')).toBeInTheDocument();
  });

  it("'리스트' 세그먼트 클릭 시 초기 currentPage(1)이 반영되어 1 페이지 버튼이 active로 렌더된다", async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    expect(screen.getByRole('button', { name: '1' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it("'포지셔닝 맵' 클릭 시 Selection 화면으로 전환되고, selectedCount 초기값이 0이라 카운트 헤더와 전체 취소 버튼이 렌더되지 않는다", async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('포지셔닝 맵'));

    expect(screen.queryByText('/10개 선택됨')).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: '전체 취소' })
    ).not.toBeInTheDocument();
  });

  it('사업부를 선택하면 사업부 뷰 프레임 칩이 나타나고, 해제하면 사라진다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    // 처음엔 사이드바에만 사업부 이름이 있다
    expect(await screen.findAllByText('키친솔루션사업부')).toHaveLength(1);
    const kitchenCheckbox = getCheckboxByLabel('키친솔루션사업부');

    await user.click(kitchenCheckbox);
    // 사이드바 + 프레임 칩 두 곳에 나타난다
    expect(screen.getAllByText('키친솔루션사업부')).toHaveLength(2);

    await user.click(kitchenCheckbox);
    expect(screen.getAllByText('키친솔루션사업부')).toHaveLength(1);
  });
});
