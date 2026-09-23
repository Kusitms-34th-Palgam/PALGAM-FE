import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
  useSearch,
} from '@tanstack/react-router';
import { useAuthStore } from '@/stores/authStore';
import type { BusinessDivision } from '@/types/businessDivision';
import { SeedWatchList } from '@/widgets/home/SeedWatchList';
import type { SeedWatchListItem } from '@/widgets/home/SeedWatchList';

const myDivisionItems: SeedWatchListItem[] = [
  {
    rank: 1,
    title: 'AI 냉장고',
    businessDivision: 'KITCHEN_SOLUTION',
    score: 85,
    rankChangeCount: 2,
  },
  {
    rank: 2,
    title: '스마트 세탁기',
    businessDivision: 'LIVING_SOLUTION',
    score: 72,
    rankChangeCount: 1,
  },
];

const allDivisionItems: SeedWatchListItem[] = [
  {
    rank: 1,
    title: '반려동물 공기청정기',
    businessDivision: 'BUILTIN_COOKING',
    score: 91,
    rankChangeCount: 3,
  },
];

function renderSeedWatchListAt(
  initialPath: string,
  props: React.ComponentProps<typeof SeedWatchList>
) {
  const rootRoute = createRootRoute({
    component: () => (
      <>
        <SeedWatchList {...props} />
        <Outlet />
      </>
    ),
  });
  const seedPoolRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/seed-pool',
    component: function SeedPool() {
      const search = useSearch({ strict: false });
      return (
        <>
          <div>seed-pool page</div>
          <div data-testid="search">{JSON.stringify(search)}</div>
        </>
      );
    },
  });
  const routeTree = rootRoute.addChildren([seedPoolRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [initialPath] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('SeedWatchList', () => {
  afterEach(() => {
    useAuthStore.setState({ user: null });
  });

  it('타이틀과 세그먼트 컨트롤, 다음 버튼이 렌더된다', async () => {
    renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

    expect(await screen.findByText('주목할 시드')).toBeInTheDocument();
    expect(screen.getByText('내 사업부')).toBeInTheDocument();
    expect(screen.getByText('전체 사업부')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '' })).toBeInTheDocument();
  });

  it('기본 세그먼트(내 사업부)에서는 myDivisionItems가 렌더된다', async () => {
    renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

    expect(await screen.findByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('스마트 세탁기')).toBeInTheDocument();
    expect(screen.queryByText('반려동물 공기청정기')).not.toBeInTheDocument();
  });

  it('"전체 사업부"로 전환하면 allDivisionItems로 교체되어 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

    await screen.findByText('AI 냉장고');
    await user.click(screen.getByText('전체 사업부'));

    expect(screen.getByText('반려동물 공기청정기')).toBeInTheDocument();
    expect(screen.queryByText('AI 냉장고')).not.toBeInTheDocument();
    expect(screen.queryByText('스마트 세탁기')).not.toBeInTheDocument();
  });

  it('"전체 사업부"에서 다시 "내 사업부"로 전환하면 myDivisionItems로 돌아온다', async () => {
    const user = userEvent.setup();
    renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

    await screen.findByText('AI 냉장고');
    await user.click(screen.getByText('전체 사업부'));
    await screen.findByText('반려동물 공기청정기');
    await user.click(screen.getByText('내 사업부'));

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.queryByText('반려동물 공기청정기')).not.toBeInTheDocument();
  });

  it('세그먼트를 전환하면 새로 나타나는 항목에는 등장 애니메이션이 적용되지 않는다', async () => {
    const user = userEvent.setup();
    renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

    await screen.findByText('AI 냉장고');
    await user.click(screen.getByText('전체 사업부'));

    expect(
      screen.getByText('반려동물 공기청정기').closest('[style*="opacity"]')
    ).toBeNull();
  });

  it('다음 버튼 클릭 시 /seed-pool로 이동한다', async () => {
    const user = userEvent.setup();
    renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

    await screen.findByText('주목할 시드');
    await user.click(screen.getByRole('button', { name: '' }));

    expect(await screen.findByText('seed-pool page')).toBeInTheDocument();
  });

  describe('다음 버튼 클릭 시 seed-pool의 cat 필터', () => {
    const loginAs = (businessDivision: BusinessDivision | null) =>
      useAuthStore.setState({
        user: { id: 1, lgUserId: 'u1', name: '홍길동', businessDivision },
      });

    it('"내 사업부"가 선택돼 있으면 유저의 사업부가 cat으로 전달된다', async () => {
      const user = userEvent.setup();
      loginAs('KITCHEN_SOLUTION');
      renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

      await screen.findByText('주목할 시드');
      await user.click(screen.getByRole('button', { name: '' }));

      expect(await screen.findByTestId('search')).toHaveTextContent(
        '{"cat":"KITCHEN_SOLUTION"}'
      );
    });

    it('"전체 사업부"가 선택돼 있으면 cat 없이 이동한다', async () => {
      const user = userEvent.setup();
      loginAs('KITCHEN_SOLUTION');
      renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

      await screen.findByText('주목할 시드');
      await user.click(screen.getByText('전체 사업부'));
      await user.click(screen.getByRole('button', { name: '' }));

      expect(await screen.findByTestId('search')).toHaveTextContent('{}');
    });

    it('유저의 사업부가 없으면 "내 사업부"여도 cat 없이 이동한다', async () => {
      const user = userEvent.setup();
      loginAs(null);
      renderSeedWatchListAt('/', { myDivisionItems, allDivisionItems });

      await screen.findByText('주목할 시드');
      await user.click(screen.getByRole('button', { name: '' }));

      expect(await screen.findByTestId('search')).toHaveTextContent('{}');
    });
  });

  it('myDivisionItems와 allDivisionItems가 모두 빈 배열이면 목록이 렌더되지 않는다', async () => {
    renderSeedWatchListAt('/', { myDivisionItems: [], allDivisionItems: [] });

    await screen.findByText('주목할 시드');

    expect(screen.queryByText('AI 냉장고')).not.toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', async () => {
    renderSeedWatchListAt('/', {
      myDivisionItems,
      allDivisionItems,
      className: 'custom-class',
    });

    await screen.findByText('주목할 시드');

    expect(document.querySelector('.custom-class')).toBeInTheDocument();
    expect(document.querySelector('.custom-class')).toHaveClass(
      'rounded-[14px]'
    );
  });

  it('루트 카드 엘리먼트에 min-w-0 클래스가 적용된다', async () => {
    renderSeedWatchListAt('/', {
      myDivisionItems,
      allDivisionItems,
      className: 'custom-class',
    });

    await screen.findByText('주목할 시드');

    expect(document.querySelector('.custom-class')).toHaveClass('min-w-0');
  });
});
