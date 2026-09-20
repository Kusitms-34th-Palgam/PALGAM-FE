import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import { SEED_POOL_MOCK_BLOCK_LIST } from '@/mocks/seedPoolBlockList';
import { SEED_POOL_MOCK_BOOKMARKS } from '@/mocks/seedPoolBookmarks';
import { SEED_POOL_MOCK_COMMENTS } from '@/mocks/seedPoolComments';
import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';
import { SEED_POOL_MOCK_RECENT_VIEWS } from '@/mocks/seedPoolRecentViews';
import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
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

  it('전체뷰에서 상단 필터 칩을 해제하면 해당 LG 연관성 블록만 숨겨진다', async () => {
    const user = userEvent.setup();
    const { container } = renderSeedPoolPage();
    const futureCount = SEED_POOL_MOCK_SEEDS.filter(
      (seed) => seed.property === 'FUTURE'
    ).length;

    await user.click(await screen.findByRole('button', { name: '미래사업' }));

    expect(container.querySelectorAll('div[hidden]')).toHaveLength(futureCount);
  });

  it('사업부 뷰에서도 상단 필터 칩 해제가 동일하게 동작한다', async () => {
    const user = userEvent.setup();
    const { container } = renderSeedPoolPage();
    const kitchenSeeds = SEED_POOL_MOCK_SEEDS.filter(
      (seed) => seed.category === 'kitchen-solution'
    );
    const kitchenFutureCount = kitchenSeeds.filter(
      (seed) => seed.property === 'FUTURE'
    ).length;

    await user.click(
      await screen.findByRole('checkbox', { name: '키친솔루션사업부' })
    );
    await user.click(screen.getByRole('button', { name: '미래사업' }));

    expect(container.querySelectorAll('div[hidden]')).toHaveLength(
      kitchenFutureCount
    );
  });

  it('사업부 뷰에서 상단 필터로 걸러지면 프레임의 N개 칩 숫자도 줄어든다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();
    const kitchenSeeds = SEED_POOL_MOCK_SEEDS.filter(
      (seed) => seed.category === 'kitchen-solution'
    );
    const kitchenVisibleAfterFilter = kitchenSeeds.filter(
      (seed) => seed.property !== 'FUTURE'
    ).length;

    await user.click(
      await screen.findByRole('checkbox', { name: '키친솔루션사업부' })
    );
    expect(screen.getByText(`${kitchenSeeds.length}개`)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '미래사업' }));

    expect(
      screen.getByText(`${kitchenVisibleAfterFilter}개`)
    ).toBeInTheDocument();
  });

  it('선택한 블록이 상단 필터로 숨겨지면 상세 패널이 닫힌다', async () => {
    const user = userEvent.setup();
    const selectedSeed = SEED_POOL_MOCK_SEEDS[0];
    renderSeedPoolPage();

    await user.click(await screen.findByText(selectedSeed.name));
    expect(
      screen.getByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).toBeInTheDocument();

    await user.click(
      screen.getByRole('button', {
        name: SEED_POOL_PROPERTY_LABEL[selectedSeed.property],
      })
    );

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).not.toBeInTheDocument();
  });

  it("'리스트' 세그먼트 클릭 시 블록 목록 항목이 리스트 행으로 렌더된다", async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    expect(
      screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title)
    ).toBeInTheDocument();
  });

  it('리스트 뷰는 페이지당 20개씩 보여주고, 총 페이지 수만큼 페이지 버튼이 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();
    const totalPages = Math.ceil(SEED_POOL_MOCK_BLOCK_LIST.length / 20);

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    expect(
      screen.getByRole('button', { name: String(totalPages) })
    ).toBeInTheDocument();
  });

  it('1페이지에는 20개, 2페이지에는 나머지 행이 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    expect(screen.getAllByText(/반복 검색 및 구매 전환/)).toHaveLength(20);

    await user.click(screen.getByRole('button', { name: '2' }));
    expect(screen.getAllByText(/반복 검색 및 구매 전환/)).toHaveLength(
      SEED_POOL_MOCK_BLOCK_LIST.length - 20
    );
  });

  it('리스트 뷰에서 2페이지를 보다가 사업부를 선택하면(페이지 수가 그대로여도) 1페이지로 리셋된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByRole('button', { name: '2' }));
    expect(screen.getByRole('button', { name: '2' })).toHaveAttribute(
      'aria-current',
      'page'
    );

    // 리빙솔루션사업부는 목 블록 전부(32개, 2페이지)와 매핑되어 페이지 수는 그대로다 —
    // 그래도 필터가 바뀌었으니 1페이지로 돌아가야 한다 (범위 클램프만으로는 안 걸리는 경우)
    await user.click(getCheckboxByLabel('리빙솔루션사업부'));

    expect(screen.getByRole('button', { name: '1' })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('리스트 뷰에서 사이드바 사업부를 선택하면 businessDivision 매핑에 따라 걸러진다 (LIVING→리빙솔루션사업부는 남고, 키친솔루션사업부는 비워진다)', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    await user.click(getCheckboxByLabel('리빙솔루션사업부'));
    expect(
      screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title)
    ).toBeInTheDocument();

    await user.click(getCheckboxByLabel('리빙솔루션사업부'));
    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_LIST[0].title)
    ).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 상단 필터로 모든 항목이 걸러지면 빈 화면이 되고 총 페이지는 1로 보정된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    // mock 블록은 전부 relationType 'INNOVATION'(혁신사업)이라, 이 칩을 끄면 리스트가 비어야 한다
    await user.click(screen.getByRole('button', { name: '혁신사업' }));

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_LIST[0].title)
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '2' })).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 항목을 클릭하면 상세 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title));

    expect(
      screen.getByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).toBeInTheDocument();
  });

  it('리스트 뷰에서 1페이지 항목을 선택한 뒤 2페이지로 이동하면 상세 패널이 닫힌다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title));
    expect(
      screen.getByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '2' }));

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).not.toBeInTheDocument();
  });

  it('리스트 상세 패널이 열리면 목록 영역의 좌우 인셋이 160px(px-40)에서 66px(px-16.5)로 줄어든다', async () => {
    const user = userEvent.setup();
    const { container } = renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    expect(container.querySelector('.overflow-y-auto.pt-15\\.25')).toHaveClass(
      'px-40'
    );

    await user.click(screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title));

    expect(container.querySelector('.overflow-y-auto.pt-15\\.25')).toHaveClass(
      'px-16.5'
    );
  });

  it('리스트 상세 패널이 열려있을 때 빈 영역을 클릭하면 닫힌다', async () => {
    const user = userEvent.setup();
    const { container } = renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title));
    expect(
      screen.getByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).toBeInTheDocument();

    // .overflow-y-auto는 SideFilter에도 있어 리스트 컨텐츠 wrapper 전용 클래스(pt-15.25)로 좁혀 특정한다.
    // px-40/px-16.5는 상세 패널 열림 여부에 따라 바뀌므로 셀렉터로 쓰지 않는다.
    await user.click(container.querySelector('.overflow-y-auto.pt-15\\.25')!);

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).not.toBeInTheDocument();
  });

  it('리스트 상세 패널이 열려있을 때 트렌드 맵으로 전환하면 닫힌다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title));
    expect(
      screen.getByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '트렌드 맵' }));

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
    ).not.toBeInTheDocument();
  });

  it('리스트 상세 패널이 열려있을 때 북마크 버튼을 클릭하면 상세 패널이 닫히고 북마크 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(SEED_POOL_MOCK_BLOCK_LIST[0].title));
    // 상세 패널 전용 텍스트로 확인한다 — SEED_POOL_MOCK_BLOCK_DETAIL.title이
    // 우연히 SEED_POOL_MOCK_BOOKMARKS 항목 중 하나와 같은 문자열이라 title로는 패널 구분이 안 된다.
    expect(screen.getByText('Why Trending')).toBeInTheDocument();

    await user.click(screen.getByText('북마크'));

    expect(screen.queryByText('Why Trending')).not.toBeInTheDocument();
    expect(
      screen.getByText(SEED_POOL_MOCK_BOOKMARKS.items[0].title)
    ).toBeInTheDocument();
  });

  it('북마크 버튼 클릭 시 북마크 패널이 열리고 목 데이터의 북마크 제목이 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));

    expect(
      screen.getByText(SEED_POOL_MOCK_BOOKMARKS.items[0].title)
    ).toBeInTheDocument();
  });

  it('코멘트 패널이 열려있을 때 북마크 버튼을 클릭하면 코멘트 패널이 닫히고 북마크 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('코멘트'));
    expect(
      screen.getAllByText(SEED_POOL_MOCK_COMMENTS.items[0].content).length
    ).toBeGreaterThan(0);

    await user.click(screen.getByText('북마크'));

    expect(
      screen.queryByText(SEED_POOL_MOCK_COMMENTS.items[0].content)
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(SEED_POOL_MOCK_BOOKMARKS.items[0].title)
    ).toBeInTheDocument();
  });

  it('상세 패널이 열려있을 때 북마크 버튼을 클릭하면 상세 패널이 닫히고 북마크 패널이 열린다', async () => {
    const user = userEvent.setup();
    const selectedSeed = SEED_POOL_MOCK_SEEDS[0];
    renderSeedPoolPage();

    await user.click(await screen.findByText(selectedSeed.name));
    // 상세 패널 전용 텍스트로 확인한다 — SEED_POOL_MOCK_BLOCK_DETAIL.title이
    // 우연히 SEED_POOL_MOCK_BOOKMARKS 항목 중 하나와 같은 문자열이라 title로는 패널 구분이 안 된다.
    expect(screen.getByText('Why Trending')).toBeInTheDocument();

    await user.click(screen.getByText('북마크'));

    expect(screen.queryByText('Why Trending')).not.toBeInTheDocument();
    expect(
      screen.getByText(SEED_POOL_MOCK_BOOKMARKS.items[0].title)
    ).toBeInTheDocument();
  });

  it('북마크 패널의 북마크 아이콘은 비활성화되어 있고 클릭해도 목록에서 사라지지 않는다', async () => {
    const user = userEvent.setup();
    const firstBookmark = SEED_POOL_MOCK_BOOKMARKS.items[0];
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));
    const icon = screen.getAllByRole('button', { name: '북마크 해제' })[0];
    expect(icon).toBeDisabled();

    await user.click(icon);

    expect(screen.getByText(firstBookmark.title)).toBeInTheDocument();
  });

  it('최근 본 버튼 클릭 시 최근 본 패널이 열리고 목 데이터의 제목이 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('최근 본'));

    expect(
      screen.getByText(SEED_POOL_MOCK_RECENT_VIEWS[0].title)
    ).toBeInTheDocument();
  });

  it('북마크 패널이 열려있을 때 최근 본 버튼을 클릭하면 북마크 패널이 닫히고 최근 본 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));
    expect(
      screen.getByText(SEED_POOL_MOCK_BOOKMARKS.items[0].title)
    ).toBeInTheDocument();

    await user.click(screen.getByText('최근 본'));

    expect(
      screen.queryByText(SEED_POOL_MOCK_BOOKMARKS.items[0].title)
    ).not.toBeInTheDocument();
    expect(
      screen.getByText(SEED_POOL_MOCK_RECENT_VIEWS[0].title)
    ).toBeInTheDocument();
  });

  it('최근 본 패널에서 북마크 아이콘을 클릭하면 해당 항목의 북마크 상태가 토글된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('최근 본'));
    const addButtonsBefore = screen.getAllByRole('button', {
      name: '북마크 추가',
    });
    const removeButtonsBefore = screen.getAllByRole('button', {
      name: '북마크 해제',
    });

    await user.click(addButtonsBefore[0]);

    expect(screen.getAllByRole('button', { name: '북마크 추가' })).toHaveLength(
      addButtonsBefore.length - 1
    );
    expect(screen.getAllByRole('button', { name: '북마크 해제' })).toHaveLength(
      removeButtonsBefore.length + 1
    );
  });

  describe('저장 맵 열람', () => {
    async function saveMapWithFirstTwoBlocks(
      user: ReturnType<typeof userEvent.setup>,
      name: string
    ) {
      await user.click(await screen.findByText('포지셔닝 맵'));
      const blocks = screen.getAllByRole('button', { pressed: false });
      await user.click(blocks[0]);
      await user.click(blocks[1]);
      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );
      await user.type(screen.getByPlaceholderText('내용을 입력하세요'), name);
      await user.click(screen.getByRole('button', { name: '맵 저장' }));
    }

    it('저장하면 토스트가 뜨고, 저장 맵 탭에서 "자세히"를 누르면 열람중 표시와 함께 해당 맵이 캔버스에 나타난다', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();

      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      expect(
        screen.getByText('[테스트 맵]을 저장했습니다.')
      ).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: '뒤로가기' }));
      await user.click(await screen.findByText('포지셔닝 맵'));
      await user.click(screen.getByRole('button', { name: '저장 맵' }));

      expect(screen.getByText('테스트 맵')).toBeInTheDocument();
      expect(screen.queryByText('열람중')).not.toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: '자세히' }));

      expect(screen.getByText('열람중')).toBeInTheDocument();
      // 저장했던 2개 블록만 캔버스에 그려진다 (빈 화면이 아니다)
      expect(
        screen
          .getAllByRole('button')
          .filter((b) => b.closest('.origin-top-left'))
      ).toHaveLength(2);
    });

    it('열람 중인 맵의 블록을 클릭하면 select 상태가 되고 상세 패널이 열린다', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();
      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));
      await user.click(await screen.findByText('포지셔닝 맵'));
      await user.click(screen.getByRole('button', { name: '저장 맵' }));
      await user.click(screen.getByRole('button', { name: '자세히' }));

      const [canvasBlock] = screen
        .getAllByRole('button')
        .filter((b) => b.closest('.origin-top-left'));
      await user.click(canvasBlock);

      expect(canvasBlock).toHaveAttribute('aria-current', 'true');
      expect(
        screen.getByText(SEED_POOL_MOCK_BLOCK_DETAIL.title)
      ).toBeInTheDocument();
    });

    it('탭을 옮기면 열람이 해제되어 열람중 표시가 사라진다', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();
      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));
      await user.click(await screen.findByText('포지셔닝 맵'));
      await user.click(screen.getByRole('button', { name: '저장 맵' }));
      await user.click(screen.getByRole('button', { name: '자세히' }));

      await user.click(screen.getByRole('button', { name: '포지셔닝 맵' }));
      await user.click(screen.getByRole('button', { name: '저장 맵' }));

      expect(screen.queryByText('열람중')).not.toBeInTheDocument();
    });
  });
});
