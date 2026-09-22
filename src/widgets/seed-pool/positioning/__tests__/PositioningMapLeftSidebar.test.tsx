import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import {
  Outlet,
  RouterProvider,
  createMemoryHistory,
  createRootRoute,
  createRoute,
  createRouter,
} from '@tanstack/react-router';
import { useState } from 'react';
import {
  PositioningMapLeftSidebar,
  type MapTab,
  type SelectedBlockItem,
} from '@/widgets/seed-pool/positioning/PositioningMapLeftSidebar';

// 활성 탭은 상위(SeedPoolPage, URL)가 소유하는 controlled prop이다 — 이 래퍼가 그 역할을 대신한다.
function SidebarHarness(
  props: React.ComponentProps<typeof PositioningMapLeftSidebar>
) {
  const [activeTab, setActiveTab] = useState<MapTab>('positioningMap');
  return (
    <PositioningMapLeftSidebar
      {...props}
      activeTab={activeTab}
      onTabChange={(tab) => {
        setActiveTab(tab);
        props.onTabChange?.(tab);
      }}
    />
  );
}

function renderSidebar(
  props: Partial<React.ComponentProps<typeof PositioningMapLeftSidebar>> = {}
) {
  const rootRoute = createRootRoute({
    component: () => <Outlet />,
  });
  const indexRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/',
    component: () => <SidebarHarness signalPath="/seed-pool" {...props} />,
  });
  const seedPoolRoute = createRoute({
    getParentRoute: () => rootRoute,
    path: '/seed-pool',
    component: () => <div>시드풀 페이지</div>,
  });
  const routeTree = rootRoute.addChildren([indexRoute, seedPoolRoute]);
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: ['/'] }),
  });

  return render(<RouterProvider router={router} />);
}

describe('PositioningMapLeftSidebar', () => {
  it('초기 렌더링 시 "포지셔닝 맵" 탭이 활성, "저장 맵"은 비활성 상태다', async () => {
    renderSidebar();

    expect(
      await screen.findByRole('button', { name: '포지셔닝 맵' })
    ).toHaveClass('text-foreground-normal');
    expect(screen.getByRole('button', { name: '저장 맵' })).toHaveClass(
      'text-foreground-tetiary'
    );
  });

  it('초기 렌더링 시 "선택 블럭"/"최근 본" 칩이 보이고 "선택 블럭"이 선택 상태다', async () => {
    renderSidebar();

    expect(
      await screen.findByRole('button', { name: '선택 블럭' })
    ).toHaveClass('bg-background-primary');
    expect(screen.getByRole('button', { name: '최근 본' })).toHaveClass(
      'bg-background-secondary'
    );
  });

  it('안내 문구 "블록을 선택해 주세요."가 항상 렌더된다', async () => {
    renderSidebar();

    expect(
      await screen.findByText('블록을 선택해 주세요.')
    ).toBeInTheDocument();
  });

  it('"저장 맵" 탭 클릭 시 활성 탭이 전환되고 칩 버튼이 사라진다', async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.click(await screen.findByRole('button', { name: '저장 맵' }));

    expect(screen.getByRole('button', { name: '저장 맵' })).toHaveClass(
      'text-foreground-normal'
    );
    expect(screen.getByRole('button', { name: '포지셔닝 맵' })).toHaveClass(
      'text-foreground-tetiary'
    );
    expect(
      screen.queryByRole('button', { name: '선택 블럭' })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: '최근 본' })
    ).not.toBeInTheDocument();
  });

  it('저장 맵이 없을 때 "블럭 선택하기" 클릭 시 "포지셔닝 맵" 탭으로 돌아오고 onStartSelecting이 호출된다', async () => {
    const user = userEvent.setup();
    const handleStart = vi.fn();
    renderSidebar({ onStartSelecting: handleStart });
    await user.click(await screen.findByRole('button', { name: '저장 맵' }));

    await user.click(screen.getByRole('button', { name: '블럭 선택하기' }));

    expect(screen.getByRole('button', { name: '포지셔닝 맵' })).toHaveClass(
      'text-foreground-normal'
    );
    expect(handleStart).toHaveBeenCalledTimes(1);
  });

  it('"저장 맵"에서 다시 "포지셔닝 맵" 탭 클릭 시 칩 버튼이 다시 나타난다', async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.click(await screen.findByRole('button', { name: '저장 맵' }));
    await user.click(screen.getByRole('button', { name: '포지셔닝 맵' }));

    expect(
      screen.getByRole('button', { name: '선택 블럭' })
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '최근 본' })).toBeInTheDocument();
  });

  it('"최근 본" 칩 클릭 시 선택 상태가 "최근 본"으로 전환된다', async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.click(await screen.findByRole('button', { name: '최근 본' }));

    expect(screen.getByRole('button', { name: '최근 본' })).toHaveClass(
      'bg-background-primary'
    );
    expect(screen.getByRole('button', { name: '선택 블럭' })).toHaveClass(
      'bg-background-secondary'
    );
  });

  it('닫기 버튼 클릭 시 onClose가 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleClose = vi.fn();
    const { container } = renderSidebar({ onClose: handleClose });
    await screen.findByRole('button', { name: '포지셔닝 맵' });
    const closeButton = container.querySelector('svg')?.closest('button');

    expect(closeButton).not.toBeNull();
    await user.click(closeButton!);

    expect(handleClose).toHaveBeenCalledTimes(1);
  });

  it('onClose를 전달하지 않으면 닫기 버튼을 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    const { container } = renderSidebar();
    await screen.findByRole('button', { name: '포지셔닝 맵' });
    const closeButton = container.querySelector('svg')?.closest('button');

    expect(closeButton).not.toBeNull();
    await expect(user.click(closeButton!)).resolves.not.toThrow();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', async () => {
    renderSidebar({ className: 'custom-class' });
    await screen.findByRole('button', { name: '포지셔닝 맵' });
    const wrapper = document.querySelector('.custom-class') as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
    expect(wrapper).toHaveClass('flex');
  });

  it('selectedBlocks에 데이터가 있으면 안내 문구 "블록을 선택해 주세요."가 사라진다', async () => {
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '아이템1',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'LIVING_SOLUTION',
      },
    ];
    renderSidebar({ selectedBlocks: blocks });
    await screen.findByRole('button', { name: '포지셔닝 맵' });

    expect(screen.queryByText('블록을 선택해 주세요.')).not.toBeInTheDocument();
  });

  it('사업부 그룹은 키친솔루션사업부->리빙솔루션사업부->빌트인/쿠킹사업부->부품솔루션사업부 순서로 렌더된다', async () => {
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '혁신아이템',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'LIVING_SOLUTION',
      },
      {
        id: 2,
        title: '미래아이템',
        hashtags: ['태그2'],
        score: 20,
        businessDivision: 'KITCHEN_SOLUTION',
      },
    ];
    renderSidebar({ selectedBlocks: blocks });

    const future = await screen.findByText('키친솔루션사업부');
    const innovation = screen.getByText('리빙솔루션사업부');

    expect(
      future.compareDocumentPosition(innovation) &
        Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it('데이터가 없는 카테고리는 그룹 자체가 렌더되지 않는다', async () => {
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '미래아이템',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'KITCHEN_SOLUTION',
      },
    ];
    renderSidebar({ selectedBlocks: blocks });
    await screen.findByText('키친솔루션사업부');

    expect(screen.queryByText('리빙솔루션사업부')).not.toBeInTheDocument();
    expect(screen.queryByText('부품솔루션사업부')).not.toBeInTheDocument();
    expect(screen.queryByText('빌트인/쿠킹사업부')).not.toBeInTheDocument();
  });

  it('카테고리 그룹 헤더 옆에 "N개" 형식으로 아이템 개수가 표시된다', async () => {
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '아이템1',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'KITCHEN_SOLUTION',
      },
      {
        id: 2,
        title: '아이템2',
        hashtags: ['태그2'],
        score: 20,
        businessDivision: 'KITCHEN_SOLUTION',
      },
    ];
    renderSidebar({ selectedBlocks: blocks });

    expect(await screen.findByText('2개')).toBeInTheDocument();
  });

  it('각 아이템은 SelectedItemCard로 렌더되어 title/hashtags/score가 그대로 보인다', async () => {
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '냉장고 아이템',
        hashtags: ['가전', '신제품'],
        score: 99,
        businessDivision: 'BUILTIN_COOKING',
      },
    ];
    renderSidebar({ selectedBlocks: blocks });

    expect(await screen.findByText('냉장고 아이템')).toBeInTheDocument();
    expect(screen.getByText('#가전')).toBeInTheDocument();
    expect(screen.getByText('#신제품')).toBeInTheDocument();
    expect(screen.getByText('99점')).toBeInTheDocument();
  });

  it('recentBlocks에 데이터가 있으면 "최근 본" 칩 클릭 시 안내 문구가 사라진다', async () => {
    const user = userEvent.setup();
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '아이템1',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'LIVING_SOLUTION',
      },
    ];
    renderSidebar({ recentBlocks: blocks });

    await user.click(await screen.findByRole('button', { name: '최근 본' }));

    expect(screen.queryByText('블록을 선택해 주세요.')).not.toBeInTheDocument();
  });

  it('"최근 본" 칩에서는 recentBlocks 배열 순서 그대로(카테고리 그룹핑 없이) 렌더된다', async () => {
    const user = userEvent.setup();
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '안정아이템',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'BUILTIN_COOKING',
      },
      {
        id: 2,
        title: '미래아이템',
        hashtags: ['태그2'],
        score: 20,
        businessDivision: 'KITCHEN_SOLUTION',
      },
    ];
    renderSidebar({ recentBlocks: blocks });

    await user.click(await screen.findByRole('button', { name: '최근 본' }));

    const stable = screen.getByText('안정아이템');
    const future = screen.getByText('미래아이템');

    expect(
      stable.compareDocumentPosition(future) & Node.DOCUMENT_POSITION_FOLLOWING
    ).toBeTruthy();
  });

  it('"최근 본" 칩에서는 카테고리 헤더("N개" 등)가 렌더되지 않는다', async () => {
    const user = userEvent.setup();
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '아이템1',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'LIVING_SOLUTION',
      },
      {
        id: 2,
        title: '아이템2',
        hashtags: ['태그2'],
        score: 20,
        businessDivision: 'LIVING_SOLUTION',
      },
    ];
    renderSidebar({ recentBlocks: blocks });

    await user.click(await screen.findByRole('button', { name: '최근 본' }));

    expect(screen.queryByText('2개')).not.toBeInTheDocument();
  });

  it('"최근 본" 칩에서 카드에 SingleBadge(사업부명)가 노출된다', async () => {
    const user = userEvent.setup();
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '아이템1',
        hashtags: ['태그1'],
        score: 10,
        businessDivision: 'LIVING_SOLUTION',
      },
    ];
    renderSidebar({ recentBlocks: blocks });

    await user.click(await screen.findByRole('button', { name: '최근 본' }));

    expect(screen.getByText('리빙솔루션사업부')).toBeInTheDocument();
  });

  it('recentBlocks가 비어 있으면 "최근 본" 칩에서 빈 상태 안내와 시그널 확인하기 버튼이 렌더된다', async () => {
    const user = userEvent.setup();
    renderSidebar();

    await user.click(await screen.findByRole('button', { name: '최근 본' }));

    expect(screen.queryByText('블록을 선택해 주세요.')).not.toBeInTheDocument();
    expect(
      screen.getByText('시드풀에서 더 확인해 볼까요?')
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: '시그널 확인하기' })
    ).toBeInTheDocument();
  });

  it('recentBlocks가 비어 있을 때 "시그널 확인하기" 버튼 클릭 시 signalPath로 이동한다', async () => {
    const user = userEvent.setup();
    renderSidebar({ signalPath: '/seed-pool' });

    await user.click(await screen.findByRole('button', { name: '최근 본' }));
    await user.click(screen.getByRole('button', { name: '시그널 확인하기' }));

    expect(await screen.findByText('시드풀 페이지')).toBeInTheDocument();
  });

  it('"선택 블럭" 칩에서는 점수 색이 사업부색으로, "최근 본" 칩에서는 기본색으로 유지된다', async () => {
    const user = userEvent.setup();
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '공통아이템',
        hashtags: ['태그1'],
        score: 42,
        businessDivision: 'COMPONENT_SOLUTION',
      },
    ];
    renderSidebar({ selectedBlocks: blocks, recentBlocks: blocks });

    expect(await screen.findByText('42점')).toHaveClass('text-foreground-blue');

    await user.click(screen.getByRole('button', { name: '최근 본' }));

    expect(screen.getByText('42점')).toHaveClass('text-foreground-primary');
  });

  describe('맵 저장 완료 상태(isMapSaved)', () => {
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '자동 커튼 시스템',
        hashtags: [],
        score: 82,
        businessDivision: 'COMPONENT_SOLUTION',
      },
      {
        id: 2,
        title: '지능형 교통 시스템',
        hashtags: [],
        score: 82,
        businessDivision: 'COMPONENT_SOLUTION',
      },
    ];

    it('제목이 읽기 전용 텍스트로 나오고 입력란·체크박스·안내 문구는 사라진다', async () => {
      const { container } = renderSidebar({
        selectedBlocks: blocks,
        isMapEditing: true,
        isMapSaved: true,
        mapName: '09051230 포지셔닝 맵',
      });

      expect(
        await screen.findByText('09051230 포지셔닝 맵')
      ).toBeInTheDocument();
      expect(screen.queryByRole('textbox')).not.toBeInTheDocument();
      expect(
        screen.queryByText('체크 해제 시, 맵 저장 대상에서 제외됩니다')
      ).not.toBeInTheDocument();
      // 카드 체크 아이콘(size-5)이 없다
      expect(container.querySelector('svg.size-5')).toBeNull();
    });

    it('selectedBlockId와 일치하는 카드만 강조 스타일이 적용된다', async () => {
      renderSidebar({
        selectedBlocks: blocks,
        isMapEditing: true,
        isMapSaved: true,
        mapName: '맵',
        selectedBlockId: 1,
      });

      const highlighted = (await screen.findByText('자동 커튼 시스템')).closest(
        'div.rounded'
      );
      const notHighlighted = screen
        .getByText('지능형 교통 시스템')
        .closest('div.rounded');

      expect(highlighted).toHaveClass('bg-background-secondary');
      expect(notHighlighted).toHaveClass('bg-background-normal');
    });

    it('"편집"·뒤로가기 클릭 시 각각 onEditClick·onClose가 호출된다', async () => {
      const user = userEvent.setup();
      const handleEdit = vi.fn();
      const handleClose = vi.fn();
      renderSidebar({
        isMapEditing: true,
        isMapSaved: true,
        mapName: '맵',
        onEditClick: handleEdit,
        onClose: handleClose,
      });

      await user.click(await screen.findByRole('button', { name: '편집' }));
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));

      expect(handleEdit).toHaveBeenCalledTimes(1);
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  describe('저장 맵 편집 중(isEditingSavedMap)', () => {
    const blocks: SelectedBlockItem[] = [
      {
        id: 1,
        title: '자동 커튼 시스템',
        hashtags: [],
        score: 82,
        businessDivision: 'COMPONENT_SOLUTION',
      },
    ];

    it('제목이 입력 가능한 텍스트박스로 나오고 뒤로가기 버튼도 함께 렌더된다', async () => {
      renderSidebar({
        selectedBlocks: blocks,
        isMapEditing: true,
        isMapSaved: false,
        isEditingSavedMap: true,
        mapName: '09051230 포지셔닝 맵',
      });

      expect(await screen.findByRole('textbox')).toHaveValue(
        '09051230 포지셔닝 맵'
      );
      expect(
        screen.getByRole('button', { name: '뒤로가기' })
      ).toBeInTheDocument();
      // "편집" 버튼은 이 상태에선 없다(이미 편집 중)
      expect(
        screen.queryByRole('button', { name: '편집' })
      ).not.toBeInTheDocument();
    });

    it('체크박스가 보이고 체크 해제 안내 문구도 함께 뜬다(isMapSaved와 달리 편집 가능)', async () => {
      renderSidebar({
        selectedBlocks: blocks,
        isMapEditing: true,
        isMapSaved: false,
        isEditingSavedMap: true,
        mapName: '맵',
      });

      expect(
        await screen.findByText('체크 해제 시, 맵 저장 대상에서 제외됩니다')
      ).toBeInTheDocument();
    });

    it('제목 입력 시 onMapNameChange가 호출되고, 뒤로가기 클릭 시 onClose가 호출된다', async () => {
      const user = userEvent.setup();
      const handleNameChange = vi.fn();
      const handleClose = vi.fn();
      renderSidebar({
        isMapEditing: true,
        isMapSaved: false,
        isEditingSavedMap: true,
        mapName: '맵',
        onMapNameChange: handleNameChange,
        onClose: handleClose,
      });

      await user.type(await screen.findByRole('textbox'), '수정');
      await user.click(screen.getByRole('button', { name: '뒤로가기' }));

      expect(handleNameChange).toHaveBeenCalled();
      expect(handleClose).toHaveBeenCalledTimes(1);
    });
  });

  it('편집 중 체크 해제하면 onUncheckedIdsChange가 해제된 id 집합으로 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    renderSidebar({
      selectedBlocks: [
        {
          id: 1,
          title: '자동 커튼 시스템',
          hashtags: [],
          score: 82,
          businessDivision: 'COMPONENT_SOLUTION',
        },
      ],
      isMapEditing: true,
      onUncheckedIdsChange: handleChange,
    });

    await user.click(await screen.findByText('자동 커튼 시스템'));

    expect(handleChange).toHaveBeenLastCalledWith(new Set([1]));
  });

  describe('선택 모드 체크 연동', () => {
    const BLOCK: SelectedBlockItem = {
      id: 101,
      title: '자동 커튼 시스템',
      hashtags: [],
      score: 82,
      businessDivision: 'COMPONENT_SOLUTION',
    };
    const checkIcon = () =>
      screen
        .getByText('자동 커튼 시스템')
        .closest('button')!
        .querySelector('svg');

    it('"최근 본" 항목은 선택 블록에 없으면 미체크로 나타난다', async () => {
      const user = userEvent.setup();
      renderSidebar({ recentBlocks: [BLOCK] });

      await user.click(await screen.findByRole('button', { name: '최근 본' }));

      expect(checkIcon()).toHaveClass('text-foreground-tetiary');
    });

    it('"최근 본" 항목은 선택 블록에 담겨 있으면 체크로 나타난다', async () => {
      const user = userEvent.setup();
      renderSidebar({ recentBlocks: [BLOCK], selectedBlocks: [BLOCK] });

      await user.click(await screen.findByRole('button', { name: '최근 본' }));

      expect(checkIcon()).toHaveClass('text-foreground-primary');
    });

    it('"최근 본" 항목을 누르면 onBlockToggle이 해당 id로 호출된다', async () => {
      const user = userEvent.setup();
      const handleToggle = vi.fn();
      renderSidebar({ recentBlocks: [BLOCK], onBlockToggle: handleToggle });

      await user.click(await screen.findByRole('button', { name: '최근 본' }));
      await user.click(screen.getByText('자동 커튼 시스템'));

      expect(handleToggle).toHaveBeenCalledWith(101);
    });

    it('"선택 블럭" 항목을 누르면 onBlockToggle이 해당 id로 호출된다', async () => {
      const user = userEvent.setup();
      const handleToggle = vi.fn();
      renderSidebar({ selectedBlocks: [BLOCK], onBlockToggle: handleToggle });

      await user.click(await screen.findByText('자동 커튼 시스템'));

      expect(handleToggle).toHaveBeenCalledWith(101);
    });
  });
});
