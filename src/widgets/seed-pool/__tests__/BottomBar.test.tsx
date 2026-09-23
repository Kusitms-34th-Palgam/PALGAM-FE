import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { useState, type ComponentProps } from 'react';
import type { ViewType } from '@/types/seed-pool/viewType';
import { BottomBar } from '@/widgets/seed-pool/BottomBar';

type HarnessProps = Omit<
  ComponentProps<typeof BottomBar>,
  | 'mapText'
  | 'onMapTextChange'
  | 'viewType'
  | 'onViewTypeChange'
  | 'isPositioning'
  | 'onPositioningChange'
> &
  Partial<Pick<ComponentProps<typeof BottomBar>, 'onViewTypeChange'>>;

// mapText·viewType·포지셔닝 열림 여부는 상위(SeedPoolPage, URL)가 소유하는 controlled prop이다 —
// 이 래퍼가 그 역할을 대신해서 아래 테스트들이 실제 사용 맥락과 동일하게 상태가 유지되는 걸 검증할 수 있게 한다.
function BottomBarHarness({ onViewTypeChange, ...props }: HarnessProps) {
  const [mapText, setMapText] = useState('');
  const [viewType, setViewType] = useState<ViewType>('trendMap');
  const [isPositioning, setIsPositioning] = useState(false);
  return (
    <BottomBar
      {...props}
      mapText={mapText}
      onMapTextChange={setMapText}
      viewType={viewType}
      onViewTypeChange={(next) => {
        setViewType(next);
        onViewTypeChange?.(next);
      }}
      isPositioning={isPositioning}
      onPositioningChange={setIsPositioning}
    />
  );
}

// label만 있고 text prop이 없는 BottombatItem은 접근성 이름이 아이콘뿐이라
// tooltip 텍스트(role="tooltip")를 찾아 상위 button으로 클릭한다.
// text와 label이 같은 문자열인 경우(예: "추가 블록 선택") tooltip span과 시각적 <p>가
// 모두 매칭되므로, 시각적 텍스트인 <p> 태그를 우선한다.
function getBarButtonByLabel(label: string) {
  const candidates = screen.getAllByText(label);
  const target = candidates.find((el) => el.tagName === 'P') ?? candidates[0];
  const button = target.closest('button');
  if (!button) throw new Error(`"${label}" 버튼을 찾을 수 없습니다.`);
  return button;
}

describe('BottomBar', () => {
  describe('BubbleView (기본 상태)', () => {
    it('기본 렌더 시 확대/전체 보기/코멘트/북마크/세그먼트/포지셔닝 맵 아이템이 모두 렌더된다', () => {
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
        />
      );

      expect(screen.getByText('확대')).toBeInTheDocument();
      expect(screen.getByText('전체 보기')).toBeInTheDocument();
      expect(screen.getByText('코멘트')).toBeInTheDocument();
      expect(screen.getByText('북마크')).toBeInTheDocument();
      expect(screen.getByText('트렌드 맵')).toBeInTheDocument();
      expect(screen.getByText('리스트')).toBeInTheDocument();
      expect(screen.getByText('포지셔닝 맵')).toBeInTheDocument();
    });

    it("'리스트' 세그먼트 클릭 시 onViewTypeChange가 'list'로 호출되고 ListView 레이아웃으로 전환된다", async () => {
      const user = userEvent.setup();
      const handleViewTypeChange = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onViewTypeChange={handleViewTypeChange}
        />
      );

      await user.click(screen.getByRole('button', { name: '리스트' }));

      expect(handleViewTypeChange).toHaveBeenCalledTimes(1);
      expect(handleViewTypeChange).toHaveBeenCalledWith('list');
      expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
    });

    it("'전체 보기' 클릭 시 onFitView가 호출된다", async () => {
      const user = userEvent.setup();
      const handleFitView = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onFitView={handleFitView}
        />
      );

      await user.click(getBarButtonByLabel('전체 보기'));

      expect(handleFitView).toHaveBeenCalledTimes(1);
    });

    it("'포지셔닝 맵' 클릭 시 Selection 화면으로 전환된다", async () => {
      const user = userEvent.setup();
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
        />
      );

      await user.click(getBarButtonByLabel('포지셔닝 맵'));

      // Selection 화면 전환 시 트렌드 맵/리스트 세그먼트가 사라진다.
      expect(screen.queryByText('트렌드 맵')).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      ).toBeInTheDocument();
    });

    it('isBookmarkPanelOpen이 true면 북마크 버튼이 aria-pressed=true로 강조 표시된다', () => {
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          isBookmarkPanelOpen
        />
      );

      expect(getBarButtonByLabel('북마크')).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });

    it('isBookmarkPanelOpen 미지정 시(기본값) 북마크 버튼이 aria-pressed=false다', () => {
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
        />
      );

      expect(getBarButtonByLabel('북마크')).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    });

    it('북마크 버튼 클릭 시 onBookmarkClick이 호출된다', async () => {
      const user = userEvent.setup();
      const handleBookmarkClick = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onBookmarkClick={handleBookmarkClick}
        />
      );

      await user.click(getBarButtonByLabel('북마크'));

      expect(handleBookmarkClick).toHaveBeenCalledTimes(1);
    });

    it('isRecentViewPanelOpen이 true면 최근 본 버튼이 aria-pressed=true로 강조 표시된다', () => {
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          isRecentViewPanelOpen
        />
      );

      expect(getBarButtonByLabel('최근 본')).toHaveAttribute(
        'aria-pressed',
        'true'
      );
    });

    it('isRecentViewPanelOpen 미지정 시(기본값) 최근 본 버튼이 aria-pressed=false다', () => {
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
        />
      );

      expect(getBarButtonByLabel('최근 본')).toHaveAttribute(
        'aria-pressed',
        'false'
      );
    });

    it('최근 본 버튼 클릭 시 onRecentViewClick이 호출된다', async () => {
      const user = userEvent.setup();
      const handleRecentViewClick = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onRecentViewClick={handleRecentViewClick}
        />
      );

      await user.click(getBarButtonByLabel('최근 본'));

      expect(handleRecentViewClick).toHaveBeenCalledTimes(1);
    });

    it('확대 버튼을 Alt 없이 클릭하면 onZoomIn이 호출되고 onZoomOut은 호출되지 않는다', async () => {
      const user = userEvent.setup();
      const handleZoomIn = vi.fn();
      const handleZoomOut = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
        />
      );

      await user.click(getBarButtonByLabel('확대'));

      expect(handleZoomIn).toHaveBeenCalledTimes(1);
      expect(handleZoomOut).not.toHaveBeenCalled();
    });

    it('확대 버튼을 Alt+클릭하면 onZoomOut이 호출되고 onZoomIn은 호출되지 않는다', () => {
      const handleZoomIn = vi.fn();
      const handleZoomOut = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onZoomIn={handleZoomIn}
          onZoomOut={handleZoomOut}
        />
      );

      fireEvent.click(getBarButtonByLabel('확대'), { altKey: true });

      expect(handleZoomOut).toHaveBeenCalledTimes(1);
      expect(handleZoomIn).not.toHaveBeenCalled();
    });
  });

  describe('ListView', () => {
    function renderListView(props: {
      currentPage: number;
      totalPages: number;
      onPageChange: (page: number) => void;
      onViewTypeChange?: (viewType: 'trendMap' | 'list') => void;
    }) {
      const result = render(
        <BottomBarHarness
          selectedCount={0}
          onClearSelection={() => {}}
          currentPage={props.currentPage}
          totalPages={props.totalPages}
          onPageChange={props.onPageChange}
          onViewTypeChange={props.onViewTypeChange}
        />
      );
      return result;
    }

    async function switchToListView() {
      const user = userEvent.setup();
      await user.click(screen.getByRole('button', { name: '리스트' }));
      return user;
    }

    it('currentPage=2, totalPages=10일 때 페이지 번호 1,2,3,4가 렌더된다', async () => {
      renderListView({
        currentPage: 2,
        totalPages: 10,
        onPageChange: () => {},
      });
      await switchToListView();

      expect(screen.getByRole('button', { name: '1' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '2' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '3' })).toBeInTheDocument();
      expect(screen.getByRole('button', { name: '4' })).toBeInTheDocument();
    });

    it('페이지 번호 클릭 시 onPageChange가 해당 번호로 호출된다', async () => {
      const handlePageChange = vi.fn();
      renderListView({
        currentPage: 2,
        totalPages: 10,
        onPageChange: handlePageChange,
      });
      const user = await switchToListView();

      await user.click(screen.getByRole('button', { name: '3' }));

      expect(handlePageChange).toHaveBeenCalledTimes(1);
      expect(handlePageChange).toHaveBeenCalledWith(3);
    });

    it('첫 윈도우에서 이전 페이지 클릭해도 onPageChange가 호출되지 않는다', async () => {
      const handlePageChange = vi.fn();
      renderListView({
        currentPage: 2,
        totalPages: 10,
        onPageChange: handlePageChange,
      });
      const user = await switchToListView();

      await user.click(getBarButtonByLabel('이전으로'));

      expect(handlePageChange).not.toHaveBeenCalled();
    });

    it('중간 윈도우에서 이전 페이지 클릭 시 onPageChange가 windowStart-4로 호출된다', async () => {
      const handlePageChange = vi.fn();
      // currentPage=6 -> windowStart=5, windowEnd=8
      renderListView({
        currentPage: 6,
        totalPages: 10,
        onPageChange: handlePageChange,
      });
      const user = await switchToListView();

      await user.click(getBarButtonByLabel('이전으로'));

      expect(handlePageChange).toHaveBeenCalledTimes(1);
      expect(handlePageChange).toHaveBeenCalledWith(1);
    });

    it('마지막 윈도우에서 다음 페이지 클릭해도 onPageChange가 호출되지 않는다', async () => {
      const handlePageChange = vi.fn();
      // currentPage=9, totalPages=10 -> windowStart=9, windowEnd=10 (마지막 윈도우)
      renderListView({
        currentPage: 9,
        totalPages: 10,
        onPageChange: handlePageChange,
      });
      const user = await switchToListView();

      await user.click(getBarButtonByLabel('다음으로'));

      expect(handlePageChange).not.toHaveBeenCalled();
    });

    it('마지막이 아닌 윈도우에서 다음 페이지 클릭 시 onPageChange가 windowStart+4로 호출된다', async () => {
      const handlePageChange = vi.fn();
      // currentPage=1 -> windowStart=1, windowEnd=4
      renderListView({
        currentPage: 1,
        totalPages: 10,
        onPageChange: handlePageChange,
      });
      const user = await switchToListView();

      await user.click(getBarButtonByLabel('다음으로'));

      expect(handlePageChange).toHaveBeenCalledTimes(1);
      expect(handlePageChange).toHaveBeenCalledWith(5);
    });

    it("ListView에서 '트렌드 맵' 세그먼트 클릭 시 onViewTypeChange가 'trendMap'으로 호출되고 BubbleView로 복귀한다", async () => {
      const handleViewTypeChange = vi.fn();
      renderListView({
        currentPage: 1,
        totalPages: 10,
        onPageChange: () => {},
        onViewTypeChange: handleViewTypeChange,
      });
      const user = await switchToListView();
      handleViewTypeChange.mockClear();

      await user.click(screen.getByRole('button', { name: '트렌드 맵' }));

      expect(handleViewTypeChange).toHaveBeenCalledTimes(1);
      expect(handleViewTypeChange).toHaveBeenCalledWith('trendMap');
      expect(screen.getByText('포지셔닝 맵')).toBeInTheDocument();
    });
  });

  describe('Selection 화면', () => {
    async function enterSelection(selectedCount: number) {
      const user = userEvent.setup();
      render(
        <BottomBarHarness
          selectedCount={selectedCount}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));
      return user;
    }

    it('selectedCount=0일 때 카운트 헤더와 전체 취소 버튼이 렌더되지 않는다', async () => {
      await enterSelection(0);

      expect(screen.queryByText('/10개 선택됨')).not.toBeInTheDocument();
      expect(
        screen.queryByRole('button', { name: '전체 취소' })
      ).not.toBeInTheDocument();
    });

    it('selectedCount=0일 때 포지셔닝 맵 만들기 클릭해도 MapEdit 화면(TextField)으로 전환되지 않는다', async () => {
      const user = await enterSelection(0);

      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );

      expect(
        screen.queryByPlaceholderText('내용을 입력하세요')
      ).not.toBeInTheDocument();
    });

    it('selectedCount>0일 때 카운트 헤더 텍스트와 전체 취소 버튼이 렌더된다', async () => {
      await enterSelection(3);

      expect(screen.getByText('3')).toBeInTheDocument();
      expect(screen.getByText('/10개 선택됨')).toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: '전체 취소' })
      ).toBeInTheDocument();
    });

    it('selectedCount=1일 때 포지셔닝 맵 만들기 버튼이 disabled 상태다', async () => {
      await enterSelection(1);

      expect(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      ).toBeDisabled();
    });

    it('selectedCount=2일 때 포지셔닝 맵 만들기 버튼이 활성화된다', async () => {
      await enterSelection(2);

      expect(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      ).toBeEnabled();
    });

    it('전체 취소 클릭 시 onClearSelection이 호출된다', async () => {
      const user = userEvent.setup();
      const handleClearSelection = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={handleClearSelection}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));

      await user.click(screen.getByRole('button', { name: '전체 취소' }));

      expect(handleClearSelection).toHaveBeenCalledTimes(1);
    });

    it('Selection 화면에서 뒤로가기 클릭 시 BubbleView로 복귀한다', async () => {
      const user = await enterSelection(3);

      await user.click(getBarButtonByLabel('뒤로가기'));

      expect(screen.getByText('트렌드 맵')).toBeInTheDocument();
      expect(screen.getByText('포지셔닝 맵')).toBeInTheDocument();
    });

    it('selectedCount>0일 때 포지셔닝 맵 만들기 클릭 시 MapEdit 화면(TextField)으로 전환된다', async () => {
      const user = await enterSelection(3);

      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );

      expect(
        screen.getByPlaceholderText('내용을 입력하세요')
      ).toBeInTheDocument();
    });

    it('확대 버튼을 Alt 없이 클릭하면 onZoomIn이 호출된다', async () => {
      const user = userEvent.setup();
      const handleZoomIn = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onZoomIn={handleZoomIn}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));

      await user.click(getBarButtonByLabel('확대'));

      expect(handleZoomIn).toHaveBeenCalledTimes(1);
    });

    it('확대 버튼을 Alt+클릭하면 onZoomOut이 호출된다', async () => {
      const user = userEvent.setup();
      const handleZoomOut = vi.fn();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onZoomOut={handleZoomOut}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));

      fireEvent.click(getBarButtonByLabel('확대'), { altKey: true });

      expect(handleZoomOut).toHaveBeenCalledTimes(1);
    });
  });

  describe('MapEdit 화면', () => {
    async function enterMapEdit() {
      const user = userEvent.setup();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));
      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );
      return user;
    }

    it('진입 직후 맵 저장 버튼이 disabled라 클릭해도 onCreateMap이 호출되지 않는다', async () => {
      const handleCreateMap = vi.fn();
      const user = userEvent.setup();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onCreateMap={handleCreateMap}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));
      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );

      await user.click(screen.getByRole('button', { name: '맵 저장' }));

      expect(handleCreateMap).not.toHaveBeenCalled();
    });

    it('텍스트를 입력했다가 다시 지우면 맵 저장 버튼이 계속 disabled로 유지된다', async () => {
      const handleCreateMap = vi.fn();
      const user = userEvent.setup();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onCreateMap={handleCreateMap}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));
      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );
      const textField = screen.getByPlaceholderText('내용을 입력하세요');

      await user.type(textField, '신규 맵');
      await user.clear(textField);
      await user.click(screen.getByRole('button', { name: '맵 저장' }));

      expect(handleCreateMap).not.toHaveBeenCalled();
    });

    it('텍스트 입력 후 맵 저장 클릭 시 onCreateMap이 입력한 텍스트로 호출되고, 저장 성공 후 바가 사라진다', async () => {
      // 저장 API가 비동기라 onCreateMap은 (name, onSuccess)로 호출된다 — mock에서 즉시
      // onSuccess를 불러 성공 케이스를 흉내낸다.
      const handleCreateMap = vi.fn((_name: string, onSuccess: () => void) =>
        onSuccess()
      );
      const user = userEvent.setup();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onCreateMap={handleCreateMap}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));
      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );
      const textField = screen.getByPlaceholderText('내용을 입력하세요');
      await user.type(textField, '신규 맵');

      await user.click(screen.getByRole('button', { name: '맵 저장' }));

      expect(handleCreateMap).toHaveBeenCalledTimes(1);
      expect(handleCreateMap).toHaveBeenCalledWith(
        '신규 맵',
        expect.any(Function)
      );
      expect(
        screen.queryByRole('button', { name: '맵 저장' })
      ).not.toBeInTheDocument();
      expect(screen.queryByText('트렌드 맵')).not.toBeInTheDocument();
    });

    it('MapEdit 화면에서 뒤로가기 클릭 시 확인 다이얼로그가 뜨고, 확인하면 블록 선택 단계로 돌아간다', async () => {
      const user = await enterMapEdit();

      await user.click(getBarButtonByLabel('뒤로가기'));

      expect(screen.getByText('선택을 종료할까요?')).toBeInTheDocument();

      await user.click(screen.getByRole('button', { name: '해제' }));

      expect(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      ).toBeInTheDocument();
      expect(screen.queryByText('트렌드 맵')).not.toBeInTheDocument();
    });

    it('뒤로가기 확인 다이얼로그에서 취소하면 MapEdit 화면이 그대로 유지된다', async () => {
      const user = await enterMapEdit();

      await user.click(getBarButtonByLabel('뒤로가기'));
      await user.click(screen.getByRole('button', { name: '취소' }));

      expect(screen.queryByText('선택을 종료할까요?')).not.toBeInTheDocument();
      expect(
        screen.getByRole('button', { name: '맵 저장' })
      ).toBeInTheDocument();
    });
  });

  describe('MapEditAddBlock 편집 화면(isEditingSavedMap)', () => {
    async function enterEditingSavedMap(
      extraProps: Partial<ComponentProps<typeof BottomBar>> = {}
    ) {
      const handleCreateMap = vi.fn((_name: string, onSuccess: () => void) =>
        onSuccess()
      );
      const user = userEvent.setup();
      render(
        <BottomBarHarness
          selectedCount={3}
          onClearSelection={() => {}}
          currentPage={1}
          totalPages={10}
          onPageChange={() => {}}
          onCreateMap={handleCreateMap}
          isEditingSavedMap
          {...extraProps}
        />
      );
      await user.click(getBarButtonByLabel('포지셔닝 맵'));
      await user.click(
        screen.getByRole('button', { name: '포지셔닝 맵 만들기' })
      );
      await user.type(
        screen.getByPlaceholderText('내용을 입력하세요'),
        '테스트 맵'
      );
      await user.click(screen.getByRole('button', { name: '맵 저장' }));
      return user;
    }

    it('편집 중이면 저장 완료 후에도 바가 사라지지 않고 "추가 블록 선택"·이름 입력란·"맵 저장"이 렌더된다', async () => {
      await enterEditingSavedMap();

      expect(getBarButtonByLabel('추가 블록 선택')).toBeInTheDocument();
      expect(
        screen.getByPlaceholderText('맵 이름을 입력해 주세요')
      ).toHaveValue('테스트 맵');
      expect(
        screen.getByRole('button', { name: '맵 저장' })
      ).toBeInTheDocument();
    });

    it('"추가 블록 선택" 클릭 시 onAddBlocks가 호출된다', async () => {
      const handleAddBlocks = vi.fn();
      const user = await enterEditingSavedMap({
        onAddBlocks: handleAddBlocks,
      });

      await user.click(getBarButtonByLabel('추가 블록 선택'));

      expect(handleAddBlocks).toHaveBeenCalledTimes(1);
    });

    it('이름 입력란을 고치면 값이 그대로 반영된다(상위와 상태 공유)', async () => {
      const user = await enterEditingSavedMap();
      const nameField = screen.getByPlaceholderText('맵 이름을 입력해 주세요');

      await user.type(nameField, '추가');

      expect(nameField).toHaveValue('테스트 맵추가');
    });

    it('"맵 저장" 클릭 시 확인 다이얼로그 없이 바로 onFinishEditingSavedMap이 호출된다', async () => {
      const handleFinish = vi.fn();
      const user = await enterEditingSavedMap({
        onFinishEditingSavedMap: handleFinish,
      });

      await user.click(screen.getByRole('button', { name: '맵 저장' }));

      expect(handleFinish).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    });
  });
});
