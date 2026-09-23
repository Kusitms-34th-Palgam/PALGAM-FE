import { act, render, screen, waitFor, within } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { http, HttpResponse } from 'msw';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import {
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import {
  MOCK_BLOCK_LIST_ITEMS,
  MOCK_BOOKMARK_ITEMS,
  MOCK_RECENT_VIEW_ITEMS,
  resetMockPositioningMaps,
} from '@/mocks/handlers';
import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';
import { server } from '@/mocks/server';
import type { BlockListItem } from '@/types/blocks/blocks';
import { SeedPoolPage } from '@/widgets/seed-pool/SeedPoolPage';
import { seedPoolSearchSchema } from '@/types/seed-pool/searchSchema';

// MSW GET /comments 핸들러가 내려주는 첫 코멘트 내용
const MOCK_COMMENT_CONTENT = '내용내용내용내용내용내용내용내용내용';

// MSW GET /bookmarks 핸들러가 내려주는 totalCount
const MOCK_BOOKMARK_TOTAL_COUNT = 2938;

// MSW GET /blocks 기본 응답(5개) — 순서: 키친 1개(45), 리빙 4개(41, 42, 35, 49)
const KITCHEN_BLOCK = MOCK_BLOCK_LIST_ITEMS[0];
const LIVING_BLOCK = MOCK_BLOCK_LIST_ITEMS[1];
const SECOND_LIVING_BLOCK = MOCK_BLOCK_LIST_ITEMS[2];

// 페이지네이션(20개 단위)을 확인하려면 기본 응답보다 많은 블록이 필요하다 — 전부 리빙솔루션
const MANY_BLOCKS_TOTAL = 32;
// ascendingAnalyzedAt이면 뒤 블록일수록 최신이라, 리스트(최신순 정렬)에서는 응답 순서와 반대로 보인다
function mockManyBlocks({ ascendingAnalyzedAt = false } = {}) {
  const items: BlockListItem[] = Array.from(
    { length: MANY_BLOCKS_TOTAL },
    (_, i) => ({
      ...LIVING_BLOCK,
      id: 101 + i,
      title: `블록 ${i} 반복 검색 및 구매 전환`,
      ...(ascendingAnalyzedAt && {
        analyzedAt: `2026-09-01T00:${String(i).padStart(2, '0')}:00Z`,
      }),
    })
  );
  server.use(
    http.get('*/blocks', () =>
      HttpResponse.json({
        success: true,
        data: {
          items,
          totalCount: items.length,
          page: 0,
          size: 100,
          assessmentNotice: null,
        },
      })
    )
  );
}

// 트렌드맵의 작은 블록은 제목을 화면에 그리지 않아 접근성 이름(버튼)으로 찾는다
function findKitchenBlockButton() {
  return screen.findByRole('button', {
    name: new RegExp(KITCHEN_BLOCK.title),
  });
}

// label(툴팁)과 text(시각적 <p>)가 같은 문자열인 BottombatItem은 접근성 이름이
// "추가 블록 선택 추가 블록 선택"처럼 겹쳐 role 쿼리로 못 찾는다 — 시각적 <p> 태그를 우선한다.
function getBarButtonByLabel(label: string) {
  const candidates = screen.getAllByText(label);
  const target = candidates.find((el) => el.tagName === 'P') ?? candidates[0];
  const button = target.closest('button');
  if (!button) throw new Error(`"${label}" 버튼을 찾을 수 없습니다.`);
  return button;
}

function getCheckboxByLabel(label: string) {
  return screen.getByRole('checkbox', { name: label });
}

// Header가 useMatches로, SeedPoolPage가 getRouteApi('/_app/seed-pool')로 라우트를 읽으므로
// 실제 라우트 id(/_app/seed-pool)와 validateSearch까지 맞춘 RouterProvider가 필요하다
function renderSeedPoolPage(initialUrl = '/seed-pool') {
  const rootRoute = createRootRoute();
  const appRoute = createRoute({ getParentRoute: () => rootRoute, id: '_app' });
  const seedPoolRoute = createRoute({
    getParentRoute: () => appRoute,
    path: '/seed-pool',
    validateSearch: seedPoolSearchSchema,
    staticData: { title: '트렌드 맵 — 신호 탐색' },
    component: SeedPoolPage,
  });
  const router = createRouter({
    routeTree: rootRoute.addChildren([appRoute.addChildren([seedPoolRoute])]),
    history: createMemoryHistory({ initialEntries: [initialUrl] }),
  });

  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });
  const result = render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
  return { ...result, router };
}

// 첫 블록을 선택해 상세 패널의 전체보기 모달을 열고, 모달 안 코멘트 입력창을 돌려준다
async function openBlockCommentModal(user: ReturnType<typeof userEvent.setup>) {
  await user.click(await findKitchenBlockButton());
  await user.click(
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await screen.findByRole('button', { name: '전체보기' }, { timeout: 3000 })
  );
  return within(screen.getByRole('dialog', { name: '댓글' })).getByRole(
    'textbox'
  );
}

// 코멘트 작성 요청 바디를 기록하는 핸들러를 등록한다
function recordCommentPosts() {
  const posts: unknown[] = [];
  server.use(
    http.post('*/comments', async ({ request }) => {
      posts.push(await request.json());
      return HttpResponse.json({ success: true, data: { id: 13 } });
    })
  );
  return posts;
}

describe('SeedPoolPage', () => {
  it('헤더 검색어는 입력이 멈춘 뒤에 대소문자 무시로 블록을 거르고 헤더 개수도 바꾼다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();
    await findKitchenBlockButton();

    await user.type(screen.getByPlaceholderText('신호검색'), 'breville');

    // 디바운스 전에는 아직 전체 블록이 그대로 보인다
    expect(
      screen.getByRole('button', { name: new RegExp(LIVING_BLOCK.title) })
    ).toBeInTheDocument();
    await waitFor(
      () =>
        expect(
          screen.queryByRole('button', {
            name: new RegExp(LIVING_BLOCK.title),
          })
        ).not.toBeInTheDocument(),
      { timeout: 2000 }
    );
    expect(await findKitchenBlockButton()).toBeInTheDocument();
    expect(screen.getByText('· 1개')).toBeInTheDocument();
  });

  it('헤더 검색어가 title에 없어도 keywords에 포함되면 해당 블록을 남긴다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();
    await findKitchenBlockButton();

    // 'laundry'는 리빙 블록의 keywords에만 있다
    await user.type(screen.getByPlaceholderText('신호검색'), 'LAUNDRY');

    await waitFor(
      () =>
        expect(
          screen.queryByRole('button', {
            name: new RegExp(KITCHEN_BLOCK.title),
          })
        ).not.toBeInTheDocument(),
      { timeout: 2000 }
    );
    expect(
      screen.getByRole('button', { name: new RegExp(LIVING_BLOCK.title) })
    ).toBeInTheDocument();
    expect(screen.getByText('· 1개')).toBeInTheDocument();
  });

  it('블록을 선택하고 전체보기 모달에서 코멘트를 전송하면 선택한 블록 id와 내용으로 POST가 나가고 성공 후 입력창이 비워진다', async () => {
    const user = userEvent.setup();
    const posts = recordCommentPosts();
    renderSeedPoolPage();
    const textbox = await openBlockCommentModal(user);

    await user.type(textbox, '새 코멘트');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));

    await waitFor(() => expect(textbox).toHaveValue(''));
    expect(posts).toEqual([
      { blockId: KITCHEN_BLOCK.id, content: '새 코멘트' },
    ]);
  });

  it('공백만 입력하고 전송하면 POST 요청이 나가지 않는다', async () => {
    const user = userEvent.setup();
    const posts = recordCommentPosts();
    renderSeedPoolPage();
    const textbox = await openBlockCommentModal(user);

    await user.type(textbox, '   ');
    await user.click(screen.getByRole('button', { name: '댓글 전송' }));
    // 뒤늦게 나가는 요청이 없는지 잠깐 더 기다려 확인한다
    await new Promise((resolve) => setTimeout(resolve, 50));

    expect(posts).toEqual([]);
    expect(textbox).toHaveValue('   ');
  });

  it('기본 렌더 시 SideFilter의 사업부 항목(체크 없음)과 BottomBar의 BubbleView 아이템이 함께 렌더된다', async () => {
    renderSeedPoolPage();

    expect(await screen.findByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.queryAllByRole('checkbox', { checked: true })).toHaveLength(
      0
    );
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

  it('포지셔닝 맵을 만들고 뒤로 간 뒤 다른 블록으로 다시 만들면, 새 미리보기 응답 전에 이전 블록이 캔버스에 보이지 않는다', async () => {
    const user = userEvent.setup();
    const clickBlock = async (block: BlockListItem) =>
      user.click(
        await screen.findByRole('button', { name: new RegExp(block.title) })
      );
    renderSeedPoolPage();

    await user.click(await screen.findByText('포지셔닝 맵'));
    await clickBlock(KITCHEN_BLOCK);
    await clickBlock(LIVING_BLOCK);
    await user.click(
      screen.getByRole('button', { name: /포지셔닝 맵 만들기/ })
    );
    // 좌측 사이드바 선택 카드 + 캔버스 블록 — 첫 미리보기가 캔버스에 반영될 때까지 기다린다
    await waitFor(() =>
      expect(
        screen.getAllByRole('button', { name: new RegExp(KITCHEN_BLOCK.title) })
      ).toHaveLength(2)
    );

    await user.click(getBarButtonByLabel('뒤로가기'));
    await user.click(screen.getByRole('button', { name: '해제' }));
    await clickBlock(SECOND_LIVING_BLOCK);
    await clickBlock(MOCK_BLOCK_LIST_ITEMS[4]);
    // 새 미리보기 응답이 오지 않는 동안의 캔버스를 본다
    server.use(
      http.post('*/positioning-maps/preview', () => new Promise(() => {}))
    );
    await user.click(
      screen.getByRole('button', { name: /포지셔닝 맵 만들기/ })
    );

    expect(
      screen.queryByRole('button', { name: new RegExp(KITCHEN_BLOCK.title) })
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

  it('사업부를 선택하면 URL의 cat에 반영되고, 해제하면 cat이 사라진다', async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage();

    await user.click(
      await screen.findByRole('checkbox', { name: '키친솔루션사업부' })
    );
    expect(router.state.location.search).toEqual({ cat: 'KITCHEN_SOLUTION' });

    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    expect(router.state.location.search).toEqual({});
  });

  it('cat이 담긴 URL로 진입하면 해당 사업부가 선택된 사업부 뷰로 렌더된다', async () => {
    renderSeedPoolPage('/seed-pool?cat=LIVING_SOLUTION');

    expect(
      await screen.findByRole('checkbox', { name: '리빙솔루션사업부' })
    ).toBeChecked();
    // 프레임 칩은 블록 목록 응답이 온 뒤에 그려진다
    await waitFor(() =>
      expect(screen.getAllByText('리빙솔루션사업부')).toHaveLength(2)
    );
  });

  it('cat이 유효하지 않은 값이면 전체 트렌드로 렌더된다', async () => {
    renderSeedPoolPage('/seed-pool?cat=INVALID');

    expect(await screen.findAllByText('키친솔루션사업부')).toHaveLength(1);
    expect(getCheckboxByLabel('키친솔루션사업부')).not.toBeChecked();
  });

  it('메가트렌드를 선택하면 URL의 mt에 반영되고, 선택 중이던 사업부는 해제된다', async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage('/seed-pool?cat=KITCHEN_SOLUTION');

    await user.click(await screen.findByRole('button', { name: '메가트렌드' }));
    await user.click(await screen.findByRole('checkbox', { name: '펫' }));
    expect(router.state.location.search).toEqual({ mt: '2' });

    await user.click(getCheckboxByLabel('건강·웰니스'));
    expect(router.state.location.search.mt).toBe('3');
    expect(getCheckboxByLabel('펫')).not.toBeChecked();
  });

  it('메가트렌드 선택 중 사업부를 선택하면 mt가 URL에서 사라진다', async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage('/seed-pool?mt=1');

    // mt가 있으면 메가트렌드 탭이 열려 있으므로 사업부 탭으로 전환한다
    await user.click(await screen.findByRole('button', { name: '사업부' }));
    await user.click(getCheckboxByLabel('리빙솔루션사업부'));

    expect(router.state.location.search).toEqual({ cat: 'LIVING_SOLUTION' });
  });

  it('mt가 선택된 채 사업부 탭으로 전환하면 mt가 URL에서 해제된다', async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage('/seed-pool?mt=1');

    await user.click(await screen.findByRole('button', { name: '사업부' }));

    expect(router.state.location.search).toEqual({});
    expect(getCheckboxByLabel('키친솔루션사업부')).not.toBeChecked();
  });

  it('mt가 담긴 URL로 진입하면 해당 메가트렌드가 체크된 상태로 렌더된다', async () => {
    renderSeedPoolPage('/seed-pool?mt=4');

    // 탭을 누르지 않아도 선택이 있는 탭이 열려 있다
    expect(
      await screen.findByRole('checkbox', { name: '시니어·에이징' })
    ).toBeChecked();
  });

  it('메가트렌드 목록 조회가 실패하면 메가트렌드 탭에 불러오지 못했다는 문구가 보인다', async () => {
    server.use(
      http.get('*/megatrend', () => new HttpResponse(null, { status: 500 }))
    );
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '메가트렌드' }));

    expect(await screen.findByText('불러오지 못했습니다')).toBeInTheDocument();
  });

  it('사업부 뷰 프레임의 N개 칩은 그 사업부의 블록 수를 보여준다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();
    const kitchenCount = MOCK_BLOCK_LIST_ITEMS.filter(
      (item) => item.businessDivision === 'KITCHEN_SOLUTION'
    ).length;

    await user.click(
      await screen.findByRole('checkbox', { name: '키친솔루션사업부' })
    );

    expect(screen.getByText(`${kitchenCount}개`)).toBeInTheDocument();
  });

  it('메가트렌드를 선택하면 그 메가트렌드에 속한 블록만 프레임 칩의 개수와 함께 보여준다', async () => {
    renderSeedPoolPage('/seed-pool?mt=8');
    const premiumCareCount = MOCK_BLOCK_LIST_ITEMS.filter((item) =>
      item.megaTrends.some((megaTrend) => megaTrend.name === '프리미엄 케어')
    ).length;

    expect(
      await screen.findByText(`${premiumCareCount}개`)
    ).toBeInTheDocument();
    // 스마트홈 블록(Roborock)은 프리미엄 케어가 아니라 사라진다
    expect(
      screen.queryByRole('button', { name: /Roborock/ })
    ).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 메가트렌드를 선택하면 그 메가트렌드의 블록만 남는다', async () => {
    renderSeedPoolPage('/seed-pool?view=list&mt=8');

    // Neakasa는 프리미엄 케어, Veilexor는 소형 주거·1인 가구
    expect(
      await screen.findByText(SECOND_LIVING_BLOCK.title)
    ).toBeInTheDocument();
    expect(screen.queryByText(LIVING_BLOCK.title)).not.toBeInTheDocument();
  });

  it('선택한 블록이 사업부 변경으로 숨겨지면 상세 패널이 닫힌다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await findKitchenBlockButton());
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText(
        SEED_POOL_MOCK_BLOCK_DETAIL.name,
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();

    // 첫 시드는 키친솔루션 — 다른 사업부 뷰로 바꾸면 그 블록이 사라진다
    await user.click(getCheckboxByLabel('리빙솔루션사업부'));

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.name)
    ).not.toBeInTheDocument();
  });

  it("'리스트'를 누르면 URL의 view=list에 반영되고 '트렌드 맵'을 누르면 view가 사라진다", async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    expect(router.state.location.search).toEqual({ view: 'list' });

    await user.click(screen.getByText('트렌드 맵'));
    expect(router.state.location.search).toEqual({});
  });

  it('뷰를 전환해도 cat 필터는 URL에 유지된다', async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage('/seed-pool?cat=LIVING_SOLUTION');

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    expect(router.state.location.search).toEqual({
      cat: 'LIVING_SOLUTION',
      view: 'list',
    });
  });

  it('view=list URL로 진입하면 리스트 뷰로 렌더된다', async () => {
    renderSeedPoolPage('/seed-pool?view=list');

    expect(await screen.findByText(LIVING_BLOCK.title)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
  });

  it('view가 유효하지 않으면 기본인 트렌드맵으로 렌더된다', async () => {
    renderSeedPoolPage('/seed-pool?view=INVALID');

    expect(await screen.findByText('포지셔닝 맵')).toBeInTheDocument();
    // 리스트 뷰에만 있는 페이지 버튼이 없으면 트렌드맵이다
    expect(screen.queryByRole('button', { name: '1' })).not.toBeInTheDocument();
  });

  it("'포지셔닝 맵'을 누르면 URL의 view=positioning에 반영되고 사이드필터가 포지셔닝 사이드바로 바뀐다", async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage();

    await user.click(await screen.findByText('포지셔닝 맵'));

    expect(router.state.location.search).toEqual({ view: 'positioning' });
    expect(
      screen.queryByRole('button', { name: '메가트렌드' })
    ).not.toBeInTheDocument();
  });

  it('view=positioning URL로 진입하면 포지셔닝 맵이 블록 선택 단계로 열린다', async () => {
    renderSeedPoolPage('/seed-pool?view=positioning');

    expect(
      await screen.findByText('블록을 선택해 주세요.')
    ).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: '메가트렌드' })
    ).not.toBeInTheDocument();
  });

  it('포지셔닝 맵이 열린 상태에서 브라우저 뒤로가기를 하면 트렌드맵으로 돌아온다', async () => {
    const user = userEvent.setup();
    const { router } = renderSeedPoolPage();

    await user.click(await screen.findByText('포지셔닝 맵'));
    expect(router.state.location.search).toEqual({ view: 'positioning' });

    act(() => router.history.back());

    expect(
      await screen.findByRole('button', { name: '메가트렌드' })
    ).toBeInTheDocument();
    expect(router.state.location.search).toEqual({});
  });

  it("'리스트' 세그먼트 클릭 시 블록 목록 항목이 리스트 행으로 렌더된다", async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    expect(screen.getByText(LIVING_BLOCK.title)).toBeInTheDocument();
  });

  it('리스트 뷰는 페이지당 20개씩 보여주고, 총 페이지 수만큼 페이지 버튼이 렌더된다', async () => {
    const user = userEvent.setup();
    mockManyBlocks();
    renderSeedPoolPage();
    const totalPages = Math.ceil(MANY_BLOCKS_TOTAL / 20);

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    expect(
      screen.getByRole('button', { name: String(totalPages) })
    ).toBeInTheDocument();
  });

  it('1페이지에는 20개, 2페이지에는 나머지 행이 렌더된다', async () => {
    const user = userEvent.setup();
    mockManyBlocks();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    expect(screen.getAllByText(/반복 검색 및 구매 전환/)).toHaveLength(20);

    await user.click(screen.getByRole('button', { name: '2' }));
    expect(screen.getAllByText(/반복 검색 및 구매 전환/)).toHaveLength(
      MANY_BLOCKS_TOTAL - 20
    );
  });

  it('리스트 뷰에서 페이지를 바꾸면 목록 스크롤 영역이 맨 위로 올라간다', async () => {
    const user = userEvent.setup();
    mockManyBlocks();
    renderSeedPoolPage();
    // vitest.setup.ts의 빈 폴리필 위에 spy를 걸어 어느 요소에서 호출됐는지 확인한다
    const scrollToSpy = vi.spyOn(Element.prototype, 'scrollTo');

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByRole('button', { name: '2' }));

    const listScrollArea = screen
      .getAllByText(/반복 검색 및 구매 전환/)[0]
      .closest('.overflow-y-auto');
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0 });
    expect(scrollToSpy.mock.contexts).toContain(listScrollArea);
    scrollToSpy.mockRestore();
  });

  it('리스트 뷰에서 2페이지를 보다가 사업부를 선택하면(페이지 수가 그대로여도) 1페이지로 리셋된다', async () => {
    const user = userEvent.setup();
    mockManyBlocks();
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

  it('리스트 뷰에서 사이드바 사업부를 선택하면 businessDivision에 따라 걸러진다 (리빙솔루션사업부는 남고, 키친솔루션사업부는 비워진다)', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));

    await user.click(getCheckboxByLabel('리빙솔루션사업부'));
    expect(screen.getByText(LIVING_BLOCK.title)).toBeInTheDocument();

    await user.click(getCheckboxByLabel('리빙솔루션사업부'));
    await user.click(getCheckboxByLabel('키친솔루션사업부'));
    expect(screen.queryByText(LIVING_BLOCK.title)).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 사업부 선택으로 모든 항목이 걸러지면 빈 화면이 되고 총 페이지는 1로 보정된다', async () => {
    const user = userEvent.setup();
    mockManyBlocks();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    // 블록이 전부 LIVING_SOLUTION이라, 키친솔루션사업부를 고르면 리스트가 비어야 한다
    await user.click(getCheckboxByLabel('키친솔루션사업부'));

    expect(
      screen.queryByText(/반복 검색 및 구매 전환/)
    ).not.toBeInTheDocument();
    expect(screen.queryByRole('button', { name: '2' })).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 블록 목록 응답을 기다리는 동안 스켈레톤을 보여주고 빈 상태 문구는 숨긴다', async () => {
    server.use(http.get('*/blocks', () => new Promise(() => {})));
    const { container } = renderSeedPoolPage('/seed-pool?view=list');

    await waitFor(() =>
      expect(
        container.querySelector(
          '.overflow-y-auto.pt-6 .bg-background-secondary-darker'
        )
      ).toBeInTheDocument()
    );
    expect(
      screen.queryByText('조회된 데이터가 없습니다.')
    ).not.toBeInTheDocument();
  });

  it('블록 목록 조회가 실패하면 실패 문구를 보여주고 빈 상태 문구는 숨긴다', async () => {
    server.use(http.get('*/blocks', () => HttpResponse.error()));
    renderSeedPoolPage('/seed-pool?view=list');

    expect(await screen.findByText('불러오지 못했습니다')).toBeInTheDocument();
    expect(
      screen.queryByText('조회된 데이터가 없습니다.')
    ).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 조회된 블록이 없으면 안내 문구를 보여준다', async () => {
    // 기본 응답에는 빌트인/쿠킹사업부 블록이 없다
    renderSeedPoolPage('/seed-pool?view=list&cat=BUILTIN_COOKING');

    expect(
      await screen.findByText('조회된 데이터가 없습니다.')
    ).toBeInTheDocument();
  });

  it('리스트 뷰에서 블록이 있으면 안내 문구를 보여주지 않는다', async () => {
    renderSeedPoolPage('/seed-pool?view=list');

    await screen.findByText(LIVING_BLOCK.title);

    expect(
      screen.queryByText('조회된 데이터가 없습니다.')
    ).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 항목을 클릭하면 상세 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(LIVING_BLOCK.title));

    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText(
        SEED_POOL_MOCK_BLOCK_DETAIL.name,
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();
  });

  it('리스트 뷰에서 1페이지 항목을 선택한 뒤 2페이지로 이동하면 상세 패널이 닫힌다', async () => {
    const user = userEvent.setup();
    mockManyBlocks();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText('블록 0 반복 검색 및 구매 전환'));
    expect(
      await screen.findByText(
        SEED_POOL_MOCK_BLOCK_DETAIL.name,
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '2' }));

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.name)
    ).not.toBeInTheDocument();
  });

  it('리스트 상세 패널에서 고객 기회 상세를 연 채 다른 항목을 선택하면 요약 화면으로 돌아간다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(LIVING_BLOCK.title));
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await user.click(
      await screen.findByRole(
        'button',
        { name: /고객 기회/ },
        { timeout: 3000 }
      )
    );
    expect(screen.getByText('항목별 평가 근거')).toBeInTheDocument();

    await user.click(screen.getByText(SECOND_LIVING_BLOCK.title));

    expect(screen.queryByText('항목별 평가 근거')).not.toBeInTheDocument();
    expect(
      await screen.findByRole(
        'button',
        { name: /고객 기회/ },
        { timeout: 3000 }
      )
    ).toBeInTheDocument();
  });

  it('리스트 상세 패널이 열리면 목록 영역의 좌우 인셋이 160px(px-40)에서 66px(px-16.5)로 줄어든다', async () => {
    const user = userEvent.setup();
    const { container } = renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    expect(container.querySelector('.overflow-y-auto.pt-6')).toHaveClass(
      'px-40'
    );

    await user.click(screen.getByText(LIVING_BLOCK.title));

    expect(container.querySelector('.overflow-y-auto.pt-6')).toHaveClass(
      'px-16.5'
    );
  });

  it('리스트 상세 패널이 열려있을 때 빈 영역을 클릭하면 닫힌다', async () => {
    const user = userEvent.setup();
    const { container } = renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(LIVING_BLOCK.title));
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText(
        SEED_POOL_MOCK_BLOCK_DETAIL.name,
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();

    // .overflow-y-auto는 SideFilter에도 있어 리스트 컨텐츠 wrapper 전용 클래스(pt-6)로 좁혀 특정한다.
    // px-40/px-16.5는 상세 패널 열림 여부에 따라 바뀌므로 셀렉터로 쓰지 않는다.
    await user.click(container.querySelector('.overflow-y-auto.pt-6')!);

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.name)
    ).not.toBeInTheDocument();
  });

  it('리스트 뷰에서 코멘트 패널이 열려있을 때 빈 영역을 클릭해도 닫히지 않는다', async () => {
    const user = userEvent.setup();
    const { container } = renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText('코멘트'));
    expect(
      screen.queryByText('빈 화면을 누르면 닫힙니다')
    ).not.toBeInTheDocument();
    expect(
      (await screen.findAllByText(MOCK_COMMENT_CONTENT)).length
    ).toBeGreaterThan(0);

    await user.click(container.querySelector('.overflow-y-auto.pt-6')!);

    expect(screen.getAllByText(MOCK_COMMENT_CONTENT).length).toBeGreaterThan(0);
  });

  it('리스트 뷰 코멘트 패널에서 삭제 표시 후 닫기 버튼을 누르면 DELETE가 나간다', async () => {
    const user = userEvent.setup();
    const deletedCommentIds: string[] = [];
    server.use(
      http.delete('*/comments/:commentId', ({ params }) => {
        deletedCommentIds.push(String(params.commentId));
        return HttpResponse.json({ success: true });
      })
    );
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText('코멘트'));
    await user.click(await screen.findByRole('button', { name: '댓글 삭제' }));
    expect(deletedCommentIds).toEqual([]);

    await user.click(screen.getByRole('button', { name: '닫기' }));

    await waitFor(() => expect(deletedCommentIds).toEqual(['2']));
  });

  it('리스트 상세 패널이 열려있을 때 트렌드 맵으로 전환하면 닫힌다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(LIVING_BLOCK.title));
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText(
        SEED_POOL_MOCK_BLOCK_DETAIL.name,
        {},
        { timeout: 3000 }
      )
    ).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '트렌드 맵' }));

    expect(
      screen.queryByText(SEED_POOL_MOCK_BLOCK_DETAIL.name)
    ).not.toBeInTheDocument();
  });

  it('리스트 상세 패널이 열려있을 때 북마크 버튼을 클릭하면 상세 패널이 닫히고 북마크 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText(LIVING_BLOCK.title));
    // 상세 패널 전용 텍스트로 확인한다 — SEED_POOL_MOCK_BLOCK_DETAIL.name이
    // 우연히 MOCK_BOOKMARK_ITEMS 항목 중 하나와 같은 문자열이라 title로는 패널 구분이 안 된다.
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('조사 우선 순위', {}, { timeout: 3000 })
    ).toBeInTheDocument();

    await user.click(screen.getByText('북마크'));

    expect(screen.queryByText('조사 우선 순위')).not.toBeInTheDocument();
    expect(screen.getByText(MOCK_BOOKMARK_ITEMS[0].title)).toBeInTheDocument();
  });

  it('상세 패널 북마크 아이콘을 클릭하면 선택한 블록 id로 등록·해제 API가 바로 나가고 성공 후 아이콘 상태가 바뀐다', async () => {
    const user = userEvent.setup();
    const postedBlockIds: string[] = [];
    const deletedBlockIds: string[] = [];
    server.use(
      http.post('*/blocks/:blockId/bookmark', ({ params }) => {
        postedBlockIds.push(String(params.blockId));
        return HttpResponse.json({ success: true });
      }),
      http.delete('*/blocks/:blockId/bookmark', ({ params }) => {
        deletedBlockIds.push(String(params.blockId));
        return HttpResponse.json({ success: true });
      })
    );
    renderSeedPoolPage();

    await user.click(await findKitchenBlockButton());
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    await user.click(
      await screen.findByRole(
        'button',
        { name: '북마크 추가' },
        { timeout: 3000 }
      )
    );

    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: '북마크 해제' })
      ).toBeInTheDocument()
    );
    expect(postedBlockIds).toEqual([String(KITCHEN_BLOCK.id)]);

    await user.click(screen.getByRole('button', { name: '북마크 해제' }));

    await waitFor(() =>
      expect(
        screen.getByRole('button', { name: '북마크 추가' })
      ).toBeInTheDocument()
    );
    expect(deletedBlockIds).toEqual([String(KITCHEN_BLOCK.id)]);
  });

  it('북마크 버튼 클릭 시 북마크 패널이 열리고 목 데이터의 북마크 제목이 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));

    expect(screen.getByText(MOCK_BOOKMARK_ITEMS[0].title)).toBeInTheDocument();
  });

  it('코멘트 패널이 열려있을 때 북마크 버튼을 클릭하면 코멘트 패널이 닫히고 북마크 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('코멘트'));
    expect(
      (await screen.findAllByText(MOCK_COMMENT_CONTENT)).length
    ).toBeGreaterThan(0);

    await user.click(screen.getByText('북마크'));

    expect(screen.queryByText(MOCK_COMMENT_CONTENT)).not.toBeInTheDocument();
    expect(screen.getByText(MOCK_BOOKMARK_ITEMS[0].title)).toBeInTheDocument();
  });

  it('사업부 필터에 가려 안 보이는 블록이면, 코멘트의 블록 링크 클릭 시 필터가 풀리고 상세 패널이 열린다', async () => {
    const user = userEvent.setup();
    server.use(
      http.get('*/comments', () =>
        HttpResponse.json({
          success: true,
          data: [
            {
              id: 1,
              blockId: KITCHEN_BLOCK.id,
              blockTitle: KITCHEN_BLOCK.title,
              authorName: '이름1',
              content: MOCK_COMMENT_CONTENT,
              createdAt: '2026-08-27',
              isDeletable: false,
            },
          ],
        })
      )
    );
    const { router } = renderSeedPoolPage('/seed-pool?cat=LIVING_SOLUTION');

    await user.click(await screen.findByText('코멘트'));
    await user.click(
      await screen.findByRole('link', { name: new RegExp(KITCHEN_BLOCK.title) })
    );

    expect(router.state.location.search).toEqual({});
    expect(screen.queryByText(MOCK_COMMENT_CONTENT)).not.toBeInTheDocument();
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('조사 우선 순위', {}, { timeout: 3000 })
    ).toBeInTheDocument();
  });

  it('검색어에만 가려 안 보이는 블록이면, 코멘트의 블록 링크 클릭 시 검색어만 지워지고 사업부 필터는 유지된다', async () => {
    const user = userEvent.setup();
    server.use(
      http.get('*/comments', () =>
        HttpResponse.json({
          success: true,
          data: [
            {
              id: 1,
              blockId: SECOND_LIVING_BLOCK.id,
              blockTitle: SECOND_LIVING_BLOCK.title,
              authorName: '이름1',
              content: MOCK_COMMENT_CONTENT,
              createdAt: '2026-08-27',
              isDeletable: false,
            },
          ],
        })
      )
    );
    const { router } = renderSeedPoolPage('/seed-pool?cat=LIVING_SOLUTION');
    await screen.findByRole('button', {
      name: new RegExp(SECOND_LIVING_BLOCK.title),
    });

    // 'laundry'는 LIVING_BLOCK의 keywords에만 있어 같은 사업부의 SECOND_LIVING_BLOCK은 검색어로만 가려진다
    await user.type(screen.getByPlaceholderText('신호검색'), 'laundry');
    await waitFor(
      () =>
        expect(
          screen.queryByRole('button', {
            name: new RegExp(SECOND_LIVING_BLOCK.title),
          })
        ).not.toBeInTheDocument(),
      { timeout: 2000 }
    );

    await user.click(screen.getByText('코멘트'));
    await user.click(
      await screen.findByRole('link', {
        name: new RegExp(SECOND_LIVING_BLOCK.title),
      })
    );

    expect(router.state.location.search).toEqual({ cat: 'LIVING_SOLUTION' });
    expect(screen.getByPlaceholderText('신호검색')).toHaveValue('');
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('조사 우선 순위', {}, { timeout: 3000 })
    ).toBeInTheDocument();
  });

  it('리스트 뷰의 다른 페이지에 있는 블록이면, 코멘트의 블록 링크 클릭 시 그 페이지로 이동해 상세 패널이 열린다', async () => {
    const user = userEvent.setup();
    mockManyBlocks();
    // index 25(0-base) → 2페이지(20개씩) 첫 항목
    const targetId = 101 + 25;
    server.use(
      http.get('*/comments', () =>
        HttpResponse.json({
          success: true,
          data: [
            {
              id: 1,
              blockId: targetId,
              blockTitle: `블록 25 반복 검색 및 구매 전환`,
              authorName: '이름1',
              content: MOCK_COMMENT_CONTENT,
              createdAt: '2026-08-27',
              isDeletable: false,
            },
          ],
        })
      )
    );
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText('코멘트'));
    await user.click(
      await screen.findByRole('link', {
        name: /블록 25 반복 검색 및 구매 전환/,
      })
    );

    expect(screen.queryByText(MOCK_COMMENT_CONTENT)).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: '2' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(
      await screen.findByText('조사 우선 순위', {}, { timeout: 3000 })
    ).toBeInTheDocument();
  });

  it('리스트 뷰가 최신순으로 정렬돼 응답 순서와 달라도, 코멘트의 블록 링크 클릭 시 정렬 기준 페이지로 이동한다', async () => {
    const user = userEvent.setup();
    mockManyBlocks({ ascendingAnalyzedAt: true });
    // 응답 index 5(1페이지)지만 최신순으로는 index 26 → 2페이지
    const targetId = 101 + 5;
    server.use(
      http.get('*/comments', () =>
        HttpResponse.json({
          success: true,
          data: [
            {
              id: 1,
              blockId: targetId,
              blockTitle: `블록 5 반복 검색 및 구매 전환`,
              authorName: '이름1',
              content: MOCK_COMMENT_CONTENT,
              createdAt: '2026-08-27',
              isDeletable: false,
            },
          ],
        })
      )
    );
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText('코멘트'));
    await user.click(
      await screen.findByRole('link', {
        name: /블록 5 반복 검색 및 구매 전환/,
      })
    );

    expect(screen.getByRole('button', { name: '2' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(
      await screen.findByText('조사 우선 순위', {}, { timeout: 3000 })
    ).toBeInTheDocument();
  });

  it('상세 패널이 열려있을 때 북마크 버튼을 클릭하면 상세 패널이 닫히고 북마크 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await findKitchenBlockButton());
    // 상세 패널 전용 텍스트로 확인한다 — SEED_POOL_MOCK_BLOCK_DETAIL.name이
    // 우연히 MOCK_BOOKMARK_ITEMS 항목 중 하나와 같은 문자열이라 title로는 패널 구분이 안 된다.
    // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
    expect(
      await screen.findByText('조사 우선 순위', {}, { timeout: 3000 })
    ).toBeInTheDocument();

    await user.click(screen.getByText('북마크'));

    expect(screen.queryByText('조사 우선 순위')).not.toBeInTheDocument();
    expect(screen.getByText(MOCK_BOOKMARK_ITEMS[0].title)).toBeInTheDocument();
  });

  it('북마크 패널에서 아이콘을 클릭하면 패널이 열려 있는 동안은 요청 없이 해제 표시만 되고, 다시 클릭하면 취소된다', async () => {
    const user = userEvent.setup();
    let requestCount = 0;
    server.use(
      http.delete('*/blocks/:blockId/bookmark', () => {
        requestCount += 1;
        return HttpResponse.json({ success: true });
      })
    );
    const firstBookmark = MOCK_BOOKMARK_ITEMS[0];
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));
    const removeButtonsBefore = screen.getAllByRole('button', {
      name: '북마크 해제',
    });
    await user.click(removeButtonsBefore[0]);

    expect(screen.getByText(firstBookmark.title)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: '북마크 해제' })).toHaveLength(
      removeButtonsBefore.length - 1
    );

    await user.click(screen.getAllByRole('button', { name: '북마크 추가' })[0]);

    expect(screen.getAllByRole('button', { name: '북마크 해제' })).toHaveLength(
      removeButtonsBefore.length
    );
    expect(requestCount).toBe(0);
  });

  it('북마크 패널의 개수는 서버 전체 개수에서 시작하고, 해제 표시하면 줄어들며 다시 누르면 복구된다', async () => {
    const user = userEvent.setup();
    const total = MOCK_BOOKMARK_TOTAL_COUNT;
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));
    expect(screen.getByText(`${total}개`)).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: '북마크 해제' })[0]);
    expect(screen.getByText(`${total - 1}개`)).toBeInTheDocument();

    await user.click(screen.getAllByRole('button', { name: '북마크 추가' })[0]);
    expect(screen.getByText(`${total}개`)).toBeInTheDocument();
  });

  it('북마크 검색어는 입력이 멈춘 뒤 title·keywords로 목록을 거르고 개수도 검색 결과로 바뀐다', async () => {
    const user = userEvent.setup();
    const [first, , wineCellar] = MOCK_BOOKMARK_ITEMS;
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));
    await user.type(screen.getByPlaceholderText('북마크 검색'), '와인셀러');

    // 디바운스 전에는 아직 전체 목록이 보인다
    expect(screen.getByText(first.title)).toBeInTheDocument();
    await waitFor(
      () => expect(screen.queryByText(first.title)).not.toBeInTheDocument(),
      { timeout: 2000 }
    );
    expect(screen.getByText(wineCellar.title)).toBeInTheDocument();
    expect(screen.getByText('1개')).toBeInTheDocument();
  });

  it('북마크 패널에서 해제 표시한 항목들은 패널을 닫으면 블록 id별로 DELETE가 한꺼번에 나간다', async () => {
    const user = userEvent.setup();
    const unbookmarkedBlockIds: string[] = [];
    server.use(
      http.delete('*/blocks/:blockId/bookmark', ({ params }) => {
        unbookmarkedBlockIds.push(String(params.blockId));
        return HttpResponse.json({ success: true });
      })
    );
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));
    const icons = screen.getAllByRole('button', { name: '북마크 해제' });
    await user.click(icons[0]);
    await user.click(icons[1]);
    expect(unbookmarkedBlockIds).toEqual([]);

    // 다른 패널로 전환하면 북마크 패널이 닫힌다
    await user.click(screen.getByText('최근 본'));

    await waitFor(() =>
      expect(unbookmarkedBlockIds.sort()).toEqual(
        MOCK_BOOKMARK_ITEMS.slice(0, 2)
          .map((bookmark) => String(bookmark.id))
          .sort()
      )
    );
  });

  it('리스트 뷰 북마크 패널에서 해제 표시한 항목들은 닫기 버튼을 누르면 블록 id별로 DELETE가 한꺼번에 나간다', async () => {
    const user = userEvent.setup();
    const unbookmarkedBlockIds: string[] = [];
    server.use(
      http.delete('*/blocks/:blockId/bookmark', ({ params }) => {
        unbookmarkedBlockIds.push(String(params.blockId));
        return HttpResponse.json({ success: true });
      })
    );
    renderSeedPoolPage();

    await user.click(await screen.findByRole('button', { name: '리스트' }));
    await user.click(screen.getByText('북마크'));
    const icons = screen.getAllByRole('button', { name: '북마크 해제' });
    await user.click(icons[0]);
    await user.click(icons[1]);
    expect(unbookmarkedBlockIds).toEqual([]);

    await user.click(screen.getByRole('button', { name: '닫기' }));

    await waitFor(() =>
      expect(unbookmarkedBlockIds.sort()).toEqual(
        MOCK_BOOKMARK_ITEMS.slice(0, 2)
          .map((bookmark) => String(bookmark.id))
          .sort()
      )
    );
  });

  it('최근 본 버튼 클릭 시 최근 본 패널이 열리고 목 데이터의 제목이 렌더된다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('최근 본'));

    expect(
      await screen.findByText(MOCK_RECENT_VIEW_ITEMS[0].title)
    ).toBeInTheDocument();
  });

  it('북마크 패널이 열려있을 때 최근 본 버튼을 클릭하면 북마크 패널이 닫히고 최근 본 패널이 열린다', async () => {
    const user = userEvent.setup();
    renderSeedPoolPage();

    await user.click(await screen.findByText('북마크'));
    expect(screen.getByText(MOCK_BOOKMARK_ITEMS[0].title)).toBeInTheDocument();

    await user.click(screen.getByText('최근 본'));

    expect(
      screen.queryByText(MOCK_BOOKMARK_ITEMS[0].title)
    ).not.toBeInTheDocument();
    expect(
      await screen.findByText(MOCK_RECENT_VIEW_ITEMS[0].title)
    ).toBeInTheDocument();
  });

  it('최근 본 패널에서 북마크 안 된 항목의 아이콘을 클릭하면 해당 블록 id로 북마크 등록 POST가 나가고 성공 후 북마크 상태가 된다', async () => {
    const user = userEvent.setup();
    const bookmarkedBlockIds: string[] = [];
    server.use(
      http.post('*/blocks/:blockId/bookmark', ({ params }) => {
        bookmarkedBlockIds.push(String(params.blockId));
        return HttpResponse.json({ success: true });
      })
    );
    renderSeedPoolPage();

    await user.click(await screen.findByText('최근 본'));
    const addButtonsBefore = await screen.findAllByRole('button', {
      name: '북마크 추가',
    });
    const removeButtonsBefore = screen.getAllByRole('button', {
      name: '북마크 해제',
    });

    await user.click(addButtonsBefore[0]);

    await waitFor(() =>
      expect(
        screen.getAllByRole('button', { name: '북마크 해제' })
      ).toHaveLength(removeButtonsBefore.length + 1)
    );
    expect(screen.getAllByRole('button', { name: '북마크 추가' })).toHaveLength(
      addButtonsBefore.length - 1
    );
    expect(bookmarkedBlockIds).toEqual([
      String(
        MOCK_RECENT_VIEW_ITEMS.find((view) => !view.isBookmarked)?.blockId
      ),
    ]);
  });

  it('최근 본 패널에서 북마크된 항목의 아이콘을 클릭하면 해당 블록 id로 북마크 해제 DELETE가 나가고 성공 후 북마크 해제 상태가 된다', async () => {
    const user = userEvent.setup();
    const unbookmarkedBlockIds: string[] = [];
    server.use(
      http.delete('*/blocks/:blockId/bookmark', ({ params }) => {
        unbookmarkedBlockIds.push(String(params.blockId));
        return HttpResponse.json({ success: true });
      })
    );
    renderSeedPoolPage();

    await user.click(await screen.findByText('최근 본'));
    const removeButtonsBefore = screen.getAllByRole('button', {
      name: '북마크 해제',
    });
    const addButtonsBefore = screen.getAllByRole('button', {
      name: '북마크 추가',
    });

    await user.click(removeButtonsBefore[0]);

    await waitFor(() =>
      expect(
        screen.getAllByRole('button', { name: '북마크 추가' })
      ).toHaveLength(addButtonsBefore.length + 1)
    );
    expect(unbookmarkedBlockIds).toEqual([
      String(MOCK_RECENT_VIEW_ITEMS.find((view) => view.isBookmarked)?.blockId),
    ]);
  });

  describe('저장 맵 열람', () => {
    // POST /positioning-maps mock이 목록을 모듈 전역 상태로 누적한다(GET /positioning-maps가
    // 저장한 맵을 그대로 돌려주도록) — 이 안에서 같은 이름으로 여러 번 저장하는 테스트가 있어
    // 매 테스트 전에 비워야 "테스트 맵" 중복으로 getByText가 깨지지 않는다
    beforeEach(() => resetMockPositioningMaps());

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

    it('저장 후 뒤로가기하면 저장 맵 탭에서 방금 저장한 맵이 열린 상태로 나타난다(GET /positioning-maps 재조회)', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();

      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      expect(
        screen.getByText('[테스트 맵]을 저장했습니다.')
      ).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: '뒤로가기' }));

      // handleClosePositioningPanel이 포지셔닝을 유지한 채 저장 맵 탭으로 이동하며 방금 저장한 맵을 연다
      expect(await screen.findByText('테스트 맵')).toBeInTheDocument();
      expect(await screen.findByText('열람중')).toBeInTheDocument();
      // GET /positioning-maps/{mapId} 상세조회로 저장했던 2개 블록만 캔버스에 그려진다
      expect(
        screen
          .getAllByRole('button')
          .filter((b) => b.closest('.origin-top-left'))
      ).toHaveLength(2);
    });

    it('처음 만드는 맵에서 사이드바 체크 해제로 1개만 남기고 맵 저장을 누르면 토스트만 뜨고 저장되지 않는다', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();
      await user.click(await screen.findByText('포지셔닝 맵'));
      const blocks = screen.getAllByRole('button', { pressed: false });
      await user.click(blocks[0]);
      await user.click(blocks[1]);
      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );

      const [sidebarBreville] = screen
        .getAllByText('Breville Oracle 커피 자동화')
        .filter((el) => !el.closest('.origin-top-left'));
      await user.click(sidebarBreville);
      await user.type(
        screen.getByPlaceholderText('내용을 입력하세요'),
        '테스트 맵'
      );
      await user.click(screen.getByRole('button', { name: '맵 저장' }));

      expect(
        await screen.findByText('블록을 2개 이상 선택해야 저장할 수 있습니다.')
      ).toBeInTheDocument();
      expect(
        screen.queryByText('[테스트 맵]을 저장했습니다.')
      ).not.toBeInTheDocument();
    });

    it('열람 중인 맵의 블록을 클릭하면 select 상태가 되고 상세 패널이 열린다', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();
      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));
      await user.click(await screen.findByText('테스트 맵'));
      await user.click(screen.getByRole('button', { name: '자세히' }));

      const [canvasBlock] = await waitFor(() => {
        const blocks = screen
          .getAllByRole('button')
          .filter((b) => b.closest('.origin-top-left'));
        expect(blocks.length).toBeGreaterThan(0);
        return blocks;
      });
      await user.click(canvasBlock);

      expect(canvasBlock).toHaveAttribute('aria-current', 'true');
      // 블록 상세 mock에 스켈레톤 확인용 2초 지연이 걸려 있어 기본 타임아웃(1초)보다 길게 잡는다
      expect(
        await screen.findByText(
          SEED_POOL_MOCK_BLOCK_DETAIL.name,
          {},
          { timeout: 3000 }
        )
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

    it('삭제 버튼 클릭 시 확인 다이얼로그가 뜨고, 취소하면 목록에 그대로 남는다', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();
      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));
      await screen.findByText('테스트 맵');

      await user.click(screen.getByRole('button', { name: '삭제' }));

      const dialog = screen.getByRole('dialog');
      expect(
        within(dialog).getByText('[테스트 맵]을 삭제할까요?')
      ).toBeInTheDocument();

      await user.click(within(dialog).getByRole('button', { name: '취소' }));

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.getByText('테스트 맵')).toBeInTheDocument();
    });

    it('삭제 확인 시 DELETE 요청 후 목록에서 사라진다', async () => {
      const user = userEvent.setup();
      renderSeedPoolPage();
      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));
      await screen.findByText('테스트 맵');

      await user.click(screen.getByRole('button', { name: '삭제' }));
      const dialog = screen.getByRole('dialog');
      await user.click(within(dialog).getByRole('button', { name: '삭제' }));

      await waitFor(() =>
        expect(screen.queryByText('테스트 맵')).not.toBeInTheDocument()
      );
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });

    it('저장 맵 탭으로 전환하면 URL에 tab=saved가 담기고, 포지셔닝 맵 탭으로 돌아오면 사라진다', async () => {
      const user = userEvent.setup();
      const { router } = renderSeedPoolPage();
      await user.click(await screen.findByText('포지셔닝 맵'));

      await user.click(screen.getByRole('button', { name: '저장 맵' }));
      expect(router.state.location.search).toEqual({
        view: 'positioning',
        tab: 'saved',
      });

      await user.click(screen.getByRole('button', { name: '포지셔닝 맵' }));
      expect(router.state.location.search).toEqual({ view: 'positioning' });
    });

    it('tab=saved URL로 진입하면 저장 맵 탭이 열린 상태로 시작한다', async () => {
      renderSeedPoolPage('/seed-pool?view=positioning&tab=saved');

      expect(
        await screen.findByRole('button', { name: '블럭 선택하기' })
      ).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '저장 맵' })).toHaveClass(
        'text-foreground-normal'
      );
    });

    it('저장 맵의 "자세히"를 누르면 URL에 map이 담기고, 탭을 옮기면 map이 사라진다', async () => {
      const user = userEvent.setup();
      const { router } = renderSeedPoolPage();
      await saveMapWithFirstTwoBlocks(user, '테스트 맵');
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));
      await user.click(await screen.findByText('포지셔닝 맵'));
      await user.click(screen.getByRole('button', { name: '저장 맵' }));

      await user.click(screen.getByRole('button', { name: '자세히' }));
      expect(router.state.location.search).toMatchObject({
        view: 'positioning',
        tab: 'saved',
        map: expect.any(String),
      });

      await user.click(screen.getByRole('button', { name: '포지셔닝 맵' }));
      expect(router.state.location.search).toEqual({ view: 'positioning' });
    });

    it('목록에 없는 map으로 진입하면 열람중 표시 없이 빈 저장 맵 화면이다', async () => {
      renderSeedPoolPage('/seed-pool?view=positioning&tab=saved&map=unknown');

      expect(
        await screen.findByRole('button', { name: '블럭 선택하기' })
      ).toBeInTheDocument();
      expect(screen.queryByText('열람중')).not.toBeInTheDocument();
    });

    it('저장 맵 탭에서 "블럭 선택하기"를 누르면 tab이 URL에서 사라지고 포지셔닝 맵 탭으로 돌아온다', async () => {
      const user = userEvent.setup();
      const { router } = renderSeedPoolPage(
        '/seed-pool?view=positioning&tab=saved'
      );

      await user.click(
        await screen.findByRole('button', { name: '블럭 선택하기' })
      );

      expect(router.state.location.search).toEqual({ view: 'positioning' });
      expect(screen.getByRole('button', { name: '포지셔닝 맵' })).toHaveClass(
        'text-foreground-normal'
      );
    });

    it('저장 맵 탭에서 브라우저 뒤로가기를 하면 포지셔닝 맵 탭으로 돌아온다', async () => {
      const user = userEvent.setup();
      const { router } = renderSeedPoolPage();
      await user.click(await screen.findByText('포지셔닝 맵'));
      await user.click(screen.getByRole('button', { name: '저장 맵' }));

      act(() => router.history.back());

      expect(
        await screen.findByRole('button', { name: '선택 블럭' })
      ).toBeInTheDocument();
      expect(router.state.location.search).toEqual({ view: 'positioning' });
    });

    describe('저장 맵 편집(isEditingSavedMap)', () => {
      it('"편집" 클릭 시 제목 입력란과 체크 해제 안내 문구가 나타난다', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');

        await user.click(screen.getByRole('button', { name: '편집' }));

        // 사이드바 입력란 + MapEditAddBlockBar의 입력란, 둘 다 같은 mapName 상태를 공유한다
        const nameInputs =
          screen.getAllByPlaceholderText('맵 이름을 입력해 주세요');
        expect(nameInputs.length).toBeGreaterThan(0);
        nameInputs.forEach((input) => expect(input).toHaveValue('테스트 맵'));
        expect(
          screen.getByText('체크 해제 시, 맵 저장 대상에서 제외됩니다')
        ).toBeInTheDocument();
      });

      it('이름만 바꾸고 뒤로가기 하면 목록에 새 이름이 반영된다(PATCH)', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');
        await user.click(screen.getByRole('button', { name: '편집' }));

        // 사이드바 입력란 + MapEditAddBlockBar의 입력란, 둘 다 같은 mapName 상태를 공유한다
        const [nameInput] =
          screen.getAllByPlaceholderText('맵 이름을 입력해 주세요');
        await user.clear(nameInput);
        await user.type(nameInput, '수정된 이름');
        await user.click(screen.getByRole('button', { name: '뒤로가기' }));

        expect(await screen.findByText('수정된 이름')).toBeInTheDocument();
        expect(screen.queryByText('테스트 맵')).not.toBeInTheDocument();
      });

      it('블록 체크 해제로 1개만 남기고 뒤로가기 하면 토스트만 뜨고 기존 맵 그대로 유지된다', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');
        await user.click(screen.getByRole('button', { name: '편집' }));

        // 캔버스 블록도 같은 제목을 보여줘(§7.1 sizeToBlockSize 조정 후) 사이드바 카드만
        // origin-top-left 컨테이너로 걸러 찾는다(추가 블록 선택 테스트와 반대 방향 필터)
        const [sidebarBreville] = screen
          .getAllByText('Breville Oracle 커피 자동화')
          .filter((el) => !el.closest('.origin-top-left'));
        await user.click(sidebarBreville);
        await user.click(screen.getByRole('button', { name: '뒤로가기' }));

        expect(
          await screen.findByText(
            '블록을 2개 이상 선택해야 저장할 수 있습니다.'
          )
        ).toBeInTheDocument();
        expect(await screen.findByText('테스트 맵')).toBeInTheDocument();
        expect(screen.getByText(/2개 신호/)).toBeInTheDocument();
      });

      it('블록 체크 해제로 1개만 남기고 맵 저장을 눌러도 토스트만 뜨고 편집 화면에 그대로 머문다', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');
        await user.click(screen.getByRole('button', { name: '편집' }));

        const [sidebarBreville] = screen
          .getAllByText('Breville Oracle 커피 자동화')
          .filter((el) => !el.closest('.origin-top-left'));
        await user.click(sidebarBreville);
        await user.click(screen.getByRole('button', { name: '맵 저장' }));

        expect(
          await screen.findByText(
            '블록을 2개 이상 선택해야 저장할 수 있습니다.'
          )
        ).toBeInTheDocument();
        expect(
          screen.getAllByPlaceholderText('맵 이름을 입력해 주세요').length
        ).toBeGreaterThan(0);
      });

      it('"추가 블록 선택" 클릭 시 트렌드맵(버블 선택)으로 전환되고 기존 선택 블록은 체크 상태다', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');
        await user.click(screen.getByRole('button', { name: '편집' }));

        await user.click(getBarButtonByLabel('추가 블록 선택'));

        // 사이드바에도 같은 제목의 카드가 남아 있어(이미 선택된 블록), 트렌드맵 버블만
        // origin-top-left 컨테이너로 걸러 찾는다(캔버스 블록 필터링과 같은 방식)
        const [kitchenBubble] = await waitFor(() => {
          const buttons = screen
            .getAllByRole('button', { name: new RegExp(KITCHEN_BLOCK.title) })
            .filter((b) => b.closest('.origin-top-left'));
          expect(buttons.length).toBeGreaterThan(0);
          return buttons;
        });
        expect(kitchenBubble).toHaveAttribute('aria-pressed', 'true');
      });

      it('추가 블록 선택 후 새 블록을 골라 맵 저장하면(POST+DELETE 재생성) 토스트가 뜨고 저장 맵 탭으로 나가지 않고 상세(읽기 전용) 화면으로 돌아간다', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');
        await user.click(screen.getByRole('button', { name: '편집' }));
        await user.click(getBarButtonByLabel('추가 블록 선택'));

        await user.click(
          await screen.findByRole('button', {
            name: new RegExp(SECOND_LIVING_BLOCK.title),
          })
        );
        await user.click(screen.getByRole('button', { name: '맵 저장' }));

        expect(
          await screen.findByText('[테스트 맵]을 저장했습니다.')
        ).toBeInTheDocument();
        // 편집 모드(입력란)에서 벗어나 읽기 전용 상세 화면으로 돌아온다 — 저장 맵 탭이 아니다
        expect(
          screen.queryByPlaceholderText('맵 이름을 입력해 주세요')
        ).not.toBeInTheDocument();
        expect(
          screen
            .getAllByRole('button')
            .filter((b) => b.closest('.origin-top-left'))
        ).toHaveLength(3);

        // 그 상태에서 뒤로가기를 눌러야 비로소 저장 맵 탭으로 나가고, 늘어난 신호 개수가 반영된다
        await user.click(screen.getByRole('button', { name: '뒤로가기' }));

        expect(await screen.findByText('테스트 맵')).toBeInTheDocument();
        expect(screen.getByText(/3개 신호/)).toBeInTheDocument();
      });

      it('아무것도 바꾸지 않고 뒤로가기 하면 목록에 중복 없이 그대로 남는다', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');
        await user.click(screen.getByRole('button', { name: '편집' }));

        await user.click(screen.getByRole('button', { name: '뒤로가기' }));

        expect(await screen.findByText('테스트 맵')).toBeInTheDocument();
        expect(screen.getByText(/2개 신호/)).toBeInTheDocument();
        expect(screen.getAllByText('테스트 맵')).toHaveLength(1);
      });

      it('블록 구성을 바꾼 뒤 뒤로가기 시 구맵 삭제(DELETE)가 실패하면 안내 alert가 뜨고 목록에 구맵이 중복으로 남는다', async () => {
        const user = userEvent.setup();
        renderSeedPoolPage();
        await saveMapWithFirstTwoBlocks(user, '테스트 맵');
        await user.click(screen.getByRole('button', { name: '편집' }));

        // 블록 구성 변경(재생성) 커밋 도중 구맵 DELETE만 실패하도록 오버라이드
        server.use(
          http.delete(
            '*/positioning-maps/:mapId',
            () => new HttpResponse(null, { status: 500 })
          )
        );
        const alertSpy = vi.spyOn(window, 'alert').mockImplementation(() => {});

        // 최소 2개 조건에 걸리지 않도록 체크 해제 대신 블록을 추가해 구성을 바꾼다
        await user.click(getBarButtonByLabel('추가 블록 선택'));
        await user.click(
          await screen.findByRole('button', {
            name: new RegExp(SECOND_LIVING_BLOCK.title),
          })
        );
        await user.click(screen.getByRole('button', { name: '뒤로가기' }));

        // 전역 에러 핸들러도 별도 alert를 띄울 수 있어 호출 횟수 대신 문구 포함 여부만 확인한다
        await waitFor(() =>
          expect(
            alertSpy.mock.calls.some((call) =>
              String(call[0]).includes(
                '[테스트 맵] 이전 맵 삭제에 실패해 저장 맵 목록에 중복으로 남아 있습니다. 목록에서 직접 삭제해 주세요.'
              )
            )
          ).toBe(true)
        );
        // 재생성(POST)은 성공했지만 구맵 삭제(DELETE)가 실패해 목록에 중복으로 남는다
        expect(await screen.findAllByText('테스트 맵')).toHaveLength(2);
      });
    });
  });
});
