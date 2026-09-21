import { useEffect, useMemo, useRef, useState } from 'react';
import { getRouteApi } from '@tanstack/react-router';
import { Toast } from '@/components/Toast';
import { BUSINESS_DIVISION_ORDER } from '@/constants/businessDivisionStyle';
import type { BottomBarMode } from '@/hooks/useBottomBarMode';
import { useDeferredDeleteBookmarks } from '@/hooks/useDeferredDeleteBookmarks';
import { useDeferredDeleteComments } from '@/hooks/useDeferredDeleteComments';
import { useCreateBlockBookmark } from '@/hooks/mutations/block/useCreateBlockBookmark';
import { useDeleteBlockBookmark } from '@/hooks/mutations/block/useDeleteBlockBookmark';
import { useCreateComment } from '@/hooks/mutations/comment/useCreateComment';
import { useComments } from '@/hooks/queries/comment/useComments';
import { useMegatrends } from '@/hooks/queries/megatrend/useMegatrends';
import { usePositioningMapPanel } from '@/hooks/usePositioningMapPanel';
import { SEED_POOL_MOCK_BLOCK_LIST } from '@/mocks/seedPoolBlockList';
import { SEED_POOL_MOCK_BOOKMARKS } from '@/mocks/seedPoolBookmarks';
import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';
import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import { SEED_POOL_MOCK_RECENT_VIEWS } from '@/mocks/seedPoolRecentViews';
import type { BusinessDivision } from '@/types/businessDivision';
import type { ViewType } from '@/types/seed-pool/viewType';
import type { RecentView } from '@/types/users/recentViews';
import { cn } from '@/utils/cn';
import { formatDate } from '@/utils/formatDate';
import { BookmarkRightSidebar } from './BookmarkRightSidebar';
import { BottomBar } from './BottomBar';
import { CommentCardRightSidebar } from './CommentCardRightSidebar';
import { ComponentList } from './ComponentList';
import { Header } from './Header';
import {
  excludeDeletedComments,
  filterBlockListItems,
  resolveBusinessView,
  toBookmarkListProps,
  toCommentItems,
  toComponentListProps,
  toInformationRightSidebarProps,
  toRecentViewListProps,
  toSelectedBlockItem,
  toSelectedBlockItemFromSeed,
} from './helpers';
import { InformationRightSidebar } from './InformationRightSidebar';
import { PositioningMapCanvas } from './positioning/PositioningMapCanvas';
import { PositioningMapEmptyView } from './positioning/PositioningMapEmptyView';
import {
  PositioningMapLeftSidebar,
  type MapTab,
  type SavedMapItem,
} from './positioning/PositioningMapLeftSidebar';
import { SideFilter } from './SideFilter';
import { TrendMap, type TrendMapHandle } from './TrendMap';
import { ViewCardRightSidebar } from './ViewCardRightSidebar';

// ponytail: 목 데이터 직접 import — API 계약(§3) 확정 시 hooks/queries로 교체

// InformationRightSidebar(trendMap variant) w-[501px] + right-5(20px)와 맞춰둔다 — 하나가 바뀌면 같이 바꿔야 한다
const DETAIL_PANEL_RESERVED_WIDTH = 521;

// 블록 목록 API 응답 예시의 기본 페이지 크기(size: 20)에 맞춘 값
const LIST_PAGE_SIZE = 20;

// 저장된 맵 — 목록 표시용 정보 + 캔버스에 다시 그릴 블록 id(배치는 시드 점수로 재계산되는 순수 함수라 저장하지 않는다)
type SavedMap = SavedMapItem & { seedIds: string[] };

// 저장 완료 토스트 자동 숨김 시간
const SAVE_TOAST_DURATION_MS = 3000;

// 라우트 파일이 이 위젯을 import하므로 Route를 직접 import하면 순환된다
const seedPoolRoute = getRouteApi('/_app/seed-pool');

// "최근 본" 칩용 — 목데이터 고정값이라 모듈 스코프에서 한 번만 변환한다
const RECENT_BLOCK_ITEMS = SEED_POOL_MOCK_RECENT_VIEWS.map(toSelectedBlockItem);

export function SeedPoolPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const {
    cat,
    mt,
    view: viewParam,
    tab: tabParam,
    map: viewingMapId,
  } = seedPoolRoute.useSearch();
  const navigate = seedPoolRoute.useNavigate();
  const {
    data: megatrends,
    isPending: isMegatrendsPending,
    isError: isMegatrendsError,
  } = useMegatrends();
  // 트렌드맵이 기본이라 view가 없으면 트렌드맵이다. 포지셔닝 맵은 트렌드맵 위에서 열린다
  const isPositioning = viewParam === 'positioning';
  const viewType: ViewType = viewParam === 'list' ? 'list' : 'trendMap';
  const [selectedSeedId, setSelectedSeedId] = useState<string | null>(null);
  const [selectedListItemId, setSelectedListItemId] = useState<number | null>(
    null
  );
  const [detailBookmarked, setDetailBookmarked] = useState(false);
  const [isCommentPanelOpen, setIsCommentPanelOpen] = useState(false);
  const [isBookmarkPanelOpen, setIsBookmarkPanelOpen] = useState(false);
  const [isRecentViewPanelOpen, setIsRecentViewPanelOpen] = useState(false);
  const [bookmarkSearchValue, setBookmarkSearchValue] = useState('');
  const { data: commentData } = useComments();
  // ponytail: 목 데이터 때문에 트렌드맵(string id)과 리스트(number id)의 선택 상태가 나뉘어 있다.
  // 블록 목록 API 연결 시 하나로 합치면 이 삼항은 사라진다
  // 선택 블록이 없으면 blockId가 빠져 전체 코멘트 쿼리와 같은 키가 된다 — 이때 결과는 상세 패널이 안 떠서 쓰이지 않는다
  const selectedBlockId =
    viewType === 'list'
      ? selectedListItemId
      : selectedSeedId != null
        ? Number(selectedSeedId)
        : null;
  const { data: blockCommentData } = useComments({
    blockId: selectedBlockId ?? undefined,
  });
  // 삭제는 화면에서 먼저 숨기고, 코멘트함·상세 패널이 모두 닫히면 서버로 한꺼번에 보낸다
  const { pendingIds: deletedCommentIds, markDeleted } =
    useDeferredDeleteComments(isCommentPanelOpen || selectedBlockId != null);
  const visibleComments = useMemo(
    () => excludeDeletedComments(commentData, deletedCommentIds),
    [commentData, deletedCommentIds]
  );
  const { mutate: createComment, isPending: isCommentSubmitting } =
    useCreateComment();
  const handleCommentSubmit = (content: string, onSuccess: () => void) => {
    // 응답 전 Enter 연타·버튼 재클릭으로 같은 코멘트가 중복 등록되지 않게 한다
    if (selectedBlockId == null || isCommentSubmitting) return;
    const trimmed = content.trim();
    if (!trimmed) return;
    createComment(
      { blockId: selectedBlockId, content: trimmed },
      { onSuccess }
    );
  };
  const blockComments = useMemo(
    () => excludeDeletedComments(blockCommentData, deletedCommentIds),
    [blockCommentData, deletedCommentIds]
  );
  const { items: bookmarks, totalCount: bookmarkTotalCount } =
    SEED_POOL_MOCK_BOOKMARKS;
  // 북마크 패널의 해제는 화면에서만 먼저 표시하고(다시 누르면 취소), 패널이 닫히면 서버로 한꺼번에 보낸다
  const {
    pendingIds: unbookmarkedIds,
    markDeleted: markUnbookmarked,
    unmarkDeleted: unmarkUnbookmarked,
  } = useDeferredDeleteBookmarks(isBookmarkPanelOpen);
  const [recentViews, setRecentViews] = useState<RecentView[]>(
    SEED_POOL_MOCK_RECENT_VIEWS
  );
  const { mutate: createBlockBookmark } = useCreateBlockBookmark();
  const { mutate: deleteBlockBookmark } = useDeleteBlockBookmark();
  const [bottomBarMode, setBottomBarMode] = useState<BottomBarMode>('view');
  const isPositioningMapCreated =
    bottomBarMode === 'mapEdit' || bottomBarMode === 'mapEditAddBlock';
  // BottomBar(MapEditBar)와 좌측 사이드바 제목 입력란이 함께 편집하는 단일 상태 —
  // 어느 한쪽이 다른 쪽 내부 상태를 ref로 왕복시키면 지연이 생겨 한글 조합이 깨진다
  const [mapName, setMapName] = useState('');
  // 사이드바에서 체크 해제한(저장 제외) 블록 id — 저장 시 대상에서 뺀다
  const [uncheckedIds, setUncheckedIds] = useState<Set<string>>(new Set());
  // ponytail: 맵 저장 API 미구현 — 로컬 상태로만 보관(새로고침 시 사라짐). API 나오면 mutation 훅으로 교체
  const [savedMaps, setSavedMaps] = useState<SavedMap[]>([]);
  const [saveToastText, setSaveToastText] = useState<string | null>(null);
  const mapRef = useRef<TrendMapHandle>(null);
  const {
    bottomBarRef,
    selectedBlockIds,
    toggleBlock: togglePositioningBlock,
    clearSelection: clearPositioningSelection,
    startSelecting: startPositioningSelection,
    close: closePositioningPanel,
  } = usePositioningMapPanel(isPositioning);

  // 저장 맵 탭 여부와 그 탭에서 열람 중인 맵 id(viewingMapId)는 URL(`tab`, `map`)에서 온다
  const positioningMapTab: MapTab =
    tabParam === 'saved' ? 'savedMap' : 'positioningMap';
  const viewingMap =
    isPositioning &&
    !isPositioningMapCreated &&
    positioningMapTab === 'savedMap'
      ? savedMaps.find((map) => map.id === viewingMapId)
      : undefined;
  // 저장 완료 직후이거나 저장 맵을 열람 중일 때 — 캔버스 블록 클릭(상세 패널)이 동작한다
  const isPositioningCanvasInteractive =
    bottomBarMode === 'mapEditAddBlock' || viewingMap !== undefined;
  const savedMapItems: SavedMapItem[] = savedMaps.map(
    ({ seedIds: _seedIds, ...item }) => ({
      ...item,
      selected: item.id === viewingMap?.id,
      onDetailClick: () => {
        navigate({ search: (prev) => ({ ...prev, map: item.id }) });
        setSelectedSeedId(null);
      },
    })
  );

  useEffect(() => {
    if (!saveToastText) return;
    const timer = setTimeout(
      () => setSaveToastText(null),
      SAVE_TOAST_DURATION_MS
    );
    return () => clearTimeout(timer);
  }, [saveToastText]);

  const handleCreateMap = (name: string) => {
    const savedSeeds = SEED_POOL_MOCK_SEEDS.filter(
      (seed) => selectedBlockIds.has(seed.id) && !uncheckedIds.has(seed.id)
    );
    setSavedMaps((prev) => [
      {
        id: crypto.randomUUID(),
        title: name,
        date: formatDate(new Date().toLocaleDateString('sv-SE')),
        signal: savedSeeds.length,
        signalsByDivision: Object.fromEntries(
          BUSINESS_DIVISION_ORDER.map((businessDivision) => [
            businessDivision,
            savedSeeds
              .filter((seed) => seed.businessDivision === businessDivision)
              .map((seed) => seed.name),
          ])
        ) as SavedMapItem['signalsByDivision'],
        seedIds: savedSeeds.map((seed) => seed.id),
      },
      ...prev,
    ]);
    setSaveToastText(`[${name}]을 저장했습니다.`);
  };

  const commentItems = useMemo(
    () => toCommentItems(visibleComments, true, markDeleted),
    [visibleComments, markDeleted]
  );

  // ponytail: 검색어(bookmarkSearchValue) 필터링 미구현 — 입력만 받고 목록은 그대로 보여준다. 추후 반영 예정.
  const bookmarkItems = useMemo(
    () =>
      bookmarks.map((bookmark) => {
        const isUnbookmarked = unbookmarkedIds.has(bookmark.id);
        return {
          id: String(bookmark.id),
          ...toBookmarkListProps(bookmark),
          bookmarked: !isUnbookmarked,
          onBookmarkClick: () =>
            isUnbookmarked
              ? unmarkUnbookmarked(bookmark.id)
              : markUnbookmarked(bookmark.id),
        };
      }),
    [bookmarks, unbookmarkedIds, markUnbookmarked, unmarkUnbookmarked]
  );

  // 해제 표시한 항목은 패널이 닫힐 때까지 서버에 반영되지 않으므로 화면에서 먼저 뺀다
  const bookmarkCount = Math.max(bookmarkTotalCount - unbookmarkedIds.size, 0);

  const recentViewItems = useMemo(
    () =>
      recentViews.map((recentView) => ({
        id: String(recentView.blockId),
        ...toRecentViewListProps(recentView),
        // 해제해도 목록에서 사라지지 않아 단건으로 바로 서버에 보내고, 성공하면 아이콘 상태를 바꾼다
        onIconClick: () => {
          const toggleBookmark = recentView.isBookmarked
            ? deleteBlockBookmark
            : createBlockBookmark;
          toggleBookmark(recentView.blockId, {
            onSuccess: () =>
              setRecentViews((prev) =>
                prev.map((rv) =>
                  rv.blockId === recentView.blockId
                    ? { ...rv, isBookmarked: !recentView.isBookmarked }
                    : rv
                )
              ),
          });
        },
      })),
    [recentViews, createBlockBookmark, deleteBlockBookmark]
  );

  // 코멘트·북마크·최근 본 패널과 상세 패널은 같은 우측 위치를 나눠 쓰므로 상호 배타적으로 연다
  const closeAllPanels = () => {
    setIsCommentPanelOpen(false);
    setIsBookmarkPanelOpen(false);
    setIsRecentViewPanelOpen(false);
  };

  const handleCommentClick = () => {
    const willOpen = !isCommentPanelOpen;
    closeAllPanels();
    if (willOpen) setIsCommentPanelOpen(true);
    setSelectedSeedId(null);
    setSelectedListItemId(null);
  };

  const handleBookmarkClick = () => {
    const willOpen = !isBookmarkPanelOpen;
    closeAllPanels();
    if (willOpen) setIsBookmarkPanelOpen(true);
    setSelectedSeedId(null);
    setSelectedListItemId(null);
  };

  const handleRecentViewClick = () => {
    const willOpen = !isRecentViewPanelOpen;
    closeAllPanels();
    if (willOpen) setIsRecentViewPanelOpen(true);
    setSelectedSeedId(null);
    setSelectedListItemId(null);
  };

  // packSeedPool은 초선형이라 페이지네이션·카운트 리렌더마다 다시 돌지 않게 memo한다
  const view = useMemo(
    () => resolveBusinessView(cat ? [cat] : [], SEED_POOL_MOCK_SEEDS),
    [cat]
  );
  const handleCategoryChange = (next?: BusinessDivision) =>
    navigate({ search: (prev) => ({ ...prev, cat: next, mt: undefined }) });
  const handleMegatrendChange = (next?: string) =>
    navigate({ search: (prev) => ({ ...prev, mt: next, cat: undefined }) });
  const handleViewTypeChange = (next: ViewType) => {
    navigate({
      search: (prev) => ({
        ...prev,
        view: next === 'trendMap' ? undefined : next,
      }),
    });
    // 상세보기(선택 상태)는 각 뷰 전용 — 다른 뷰로 전환하면 닫는다
    setSelectedSeedId(null);
    setSelectedListItemId(null);
  };
  // 열거나 닫을 땐 탭·열람 중인 맵도 함께 초기화한다 — 다시 열면 항상 '포지셔닝 맵' 탭에서 시작한다
  const handlePositioningChange = (open: boolean) =>
    navigate({
      search: (prev) => ({
        ...prev,
        view: open ? 'positioning' : undefined,
        tab: undefined,
        map: undefined,
      }),
    });
  const handlePositioningTabChange = (tab: MapTab) => {
    navigate({
      search: (prev) => ({
        ...prev,
        tab: tab === 'savedMap' ? 'saved' : undefined,
        map: undefined,
      }),
    });
    setSelectedSeedId(null);
  };

  // 사업부가 바뀌면 이전 사업부 기준으로 보던 페이지가 아니라 1페이지부터 보여준다.
  // (렌더 중 상태 조정 패턴 — effect로 setState하면 리렌더가 한 번 더 발생한다)
  const filterKey = view?.unit.id ?? 'all';
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (prevFilterKey !== filterKey) {
    setPrevFilterKey(filterKey);
    setCurrentPage(1);
  }

  const activeSeeds = view ? view.seeds : SEED_POOL_MOCK_SEEDS;
  // 선택한 블록이 사업부 변경으로 숨겨지면 안 보이는 블록의 상세 패널이
  // 계속 떠 있지 않게 선택을 해제한다
  if (
    selectedSeedId != null &&
    !activeSeeds.some((seed) => seed.id === selectedSeedId)
  ) {
    setSelectedSeedId(null);
  }

  const filteredListItems = useMemo(
    () =>
      filterBlockListItems(SEED_POOL_MOCK_BLOCK_LIST, view?.unit.id ?? null),
    [view]
  );
  const totalPages = Math.max(
    Math.ceil(filteredListItems.length / LIST_PAGE_SIZE),
    1
  );
  // 필터로 페이지 수가 줄어도 currentPage가 범위를 벗어나 빈 화면이 되지 않게 클램프
  const safePage = Math.min(currentPage, totalPages);
  const pagedListItems = filteredListItems.slice(
    (safePage - 1) * LIST_PAGE_SIZE,
    safePage * LIST_PAGE_SIZE
  );
  // 선택한 리스트 항목이 필터로 숨겨지거나(다른 페이지로 넘어가) 현재 페이지에 없으면
  // 안 보이는 항목의 상세 패널이 계속 떠 있지 않게 선택을 해제한다
  if (
    selectedListItemId != null &&
    !pagedListItems.some((item) => item.id === selectedListItemId)
  ) {
    setSelectedListItemId(null);
  }

  return (
    // h-full 대신 h-screen — AppLayout 루트가 min-h-screen(하한선만 있음)이라 h-full로는 실제 높이가 확정되지 않는다.
    <div className="flex h-screen flex-col">
      {/* count API 미구현 — 목 데이터 개수로 대체, 연동되면 seed pool 쿼리 결과로 교체 */}
      <Header seedCount={SEED_POOL_MOCK_SEEDS.length} />
      <div className="flex min-h-0 flex-1 bg-gray-200">
        {isPositioning ? (
          <PositioningMapLeftSidebar
            selectedBlocks={SEED_POOL_MOCK_SEEDS.filter((seed) =>
              selectedBlockIds.has(seed.id)
            ).map(toSelectedBlockItemFromSeed)}
            recentBlocks={RECENT_BLOCK_ITEMS}
            signalPath="/seed-pool"
            onClose={() => {
              setSelectedSeedId(null);
              closePositioningPanel();
            }}
            activeTab={positioningMapTab}
            onTabChange={handlePositioningTabChange}
            onStartSelecting={startPositioningSelection}
            savedMaps={savedMapItems}
            isMapEditing={isPositioningMapCreated}
            isMapSaved={bottomBarMode === 'mapEditAddBlock'}
            mapName={mapName}
            onMapNameChange={setMapName}
            onUncheckedIdsChange={setUncheckedIds}
            onBlockToggle={togglePositioningBlock}
            // ponytail: "편집" 동작(편집 모드 재진입) 미정 — 추후 연결
            onEditClick={() => {}}
          />
        ) : (
          <SideFilter
            megatrends={megatrends}
            isLoading={isMegatrendsPending}
            isError={isMegatrendsError}
            selectedCategoryId={cat}
            onCategoryChange={handleCategoryChange}
            selectedMegatrendId={mt}
            onMegatrendChange={handleMegatrendChange}
          />
        )}
        {/* 리스트 뷰의 상세 패널은 떠있는 카드가 아니라 실제 폭을 차지해 목록 영역을 밀어낸다 —
        트렌드맵 상세 패널(떠있는 카드, panelReservedWidth로 캔버스만 비켜줌)과는 다른 구조(Figma 두 variant 차이) */}
        <div className="relative flex flex-1 overflow-hidden">
          <div className="relative min-w-0 flex-1 overflow-hidden">
            <div
              // 리스트는 사업부 선택과 무관한 데이터라 key를 view.unit.id에 걸면 사업부를 바꿀
              // 때마다 내용이 그대로인데도 매번 리마운트되어 페이드인이 깜빡인다 — 리스트일 땐
              // 고정 key로 둬 필터 결과만 자연스럽게 갱신되게 한다.
              key={
                isPositioningMapCreated
                  ? 'positioningMapCanvas'
                  : viewingMap
                    ? `positioningMapView-${viewingMap.id}`
                    : isPositioning && positioningMapTab === 'savedMap'
                      ? 'positioningMapEmpty'
                      : viewType === 'list'
                        ? 'list'
                        : `trendMap-${view?.unit.id ?? 'all'}`
              }
              className={cn(
                'absolute inset-0 animate-[seed-pool-fade-in_150ms_ease-out]',
                viewType === 'list' && 'bg-background-normal'
              )}
            >
              {isPositioningMapCreated || viewingMap ? (
                <PositioningMapCanvas
                  seeds={SEED_POOL_MOCK_SEEDS.filter((seed) =>
                    viewingMap
                      ? viewingMap.seedIds.includes(seed.id)
                      : selectedBlockIds.has(seed.id) &&
                        !uncheckedIds.has(seed.id)
                  )}
                  {...(isPositioningCanvasInteractive && {
                    selectedSeedId,
                    onSeedClick: setSelectedSeedId,
                    onEmptyClick: () => setSelectedSeedId(null),
                    panelReservedWidth: DETAIL_PANEL_RESERVED_WIDTH,
                  })}
                />
              ) : isPositioning && positioningMapTab === 'savedMap' ? (
                <PositioningMapEmptyView />
              ) : viewType === 'list' ? (
                <div
                  // 빈 영역(행이 아닌 컨테이너 자체) 클릭 시에만 상세·코멘트 패널을 닫는다 — 트렌드맵의 onEmptyClick과 동일한 의미
                  onClick={(e) => {
                    if (e.target !== e.currentTarget) return;
                    setSelectedListItemId(null);
                    setIsCommentPanelOpen(false);
                  }}
                  className={cn(
                    'h-full overflow-y-auto pt-15.25 pb-20.75',
                    selectedListItemId != null ||
                      isCommentPanelOpen ||
                      isBookmarkPanelOpen ||
                      isRecentViewPanelOpen
                      ? 'px-16.5'
                      : 'px-40'
                  )}
                >
                  {pagedListItems.map((item) => (
                    <ComponentList
                      key={item.id}
                      {...toComponentListProps(item)}
                      onClick={() => {
                        setSelectedListItemId(item.id);
                        closeAllPanels();
                      }}
                    />
                  ))}
                </div>
              ) : (
                <TrendMap
                  ref={mapRef}
                  seeds={activeSeeds}
                  layoutMode={view ? 'business' : undefined}
                  frame={
                    view
                      ? {
                          label: view.unit.label,
                          products: [],
                          count: view.seeds.length,
                        }
                      : undefined
                  }
                  selectedSeedId={selectedSeedId}
                  checkedIds={selectedBlockIds}
                  centerOnClick={!isPositioning}
                  onSeedClick={(id) => {
                    if (isPositioning) {
                      togglePositioningBlock(id);
                      return;
                    }
                    setSelectedSeedId(id);
                    closeAllPanels();
                  }}
                  onEmptyClick={() => {
                    setSelectedSeedId(null);
                    closeAllPanels();
                  }}
                  panelReservedWidth={DETAIL_PANEL_RESERVED_WIDTH}
                />
              )}
            </div>
            <BottomBar
              ref={bottomBarRef}
              onModeChange={(mode) => {
                // 포지셔닝 맵으로 전환하면 트렌드맵 우측에 떠있던 패널들을 닫는다
                // 저장 완료(mapEditAddBlock)·저장 맵 열람 중에는
                // 캔버스 블록 선택을 유지해야 하므로 여기서 지우지 않는다
                if (
                  mode !== 'view' &&
                  mode !== 'mapEditAddBlock' &&
                  !viewingMap
                ) {
                  setSelectedSeedId(null);
                  closeAllPanels();
                }
                // 이미 비어 있으면 같은 참조를 반환한다(usePositioningMapPanel과 같은 이유)
                if (mode === 'view') {
                  setUncheckedIds((prev) =>
                    prev.size === 0 ? prev : new Set()
                  );
                }
                setBottomBarMode(mode);
              }}
              mapText={mapName}
              onMapTextChange={setMapName}
              onCreateMap={handleCreateMap}
              className={cn(
                'absolute bottom-4 left-1/2 -translate-x-1/2',
                // 저장 맵 탭에서는 바텀바를 숨긴다. unmount 대신 display:none만
                isPositioning && positioningMapTab === 'savedMap' && 'hidden'
              )}
              selectedCount={selectedBlockIds.size}
              onClearSelection={clearPositioningSelection}
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
              viewType={viewType}
              onViewTypeChange={handleViewTypeChange}
              isPositioning={isPositioning}
              onPositioningChange={handlePositioningChange}
              onFitView={() => mapRef.current?.resetView()}
              isCommentPanelOpen={isCommentPanelOpen}
              onCommentClick={handleCommentClick}
              isBookmarkPanelOpen={isBookmarkPanelOpen}
              onBookmarkClick={handleBookmarkClick}
              isRecentViewPanelOpen={isRecentViewPanelOpen}
              onRecentViewClick={handleRecentViewClick}
            />
            {saveToastText && (
              <Toast
                text={saveToastText}
                className="absolute bottom-4 left-1/2 z-40 -translate-x-1/2"
              />
            )}
            {viewType === 'trendMap' && selectedSeedId && (
              <InformationRightSidebar
                // 시드가 바뀌면 열려 있던 상세 화면·코멘트 입력 상태가 남지 않도록 리마운트한다
                key={selectedSeedId}
                variant="trendMap"
                // ponytail: 144px = 상단 32px + (BottomBar 기본 높이 64px + bottom-4 16px + 여유 32px).
                // BottomBar 기본(뷰) 모드 높이 기준 — 선택 모드 등 더 높아지는 상태에서는 여백이 줄어든다.
                // 내용이 max-height를 넘으면 사이드바 내부 스크롤 영역이 스크롤된다.
                // 코멘트 팝오버는 body로 포털해 바깥 div의 overflow에 잘리지 않으므로 여기엔 overflow-y-auto를 걸지 않는다.
                // 포지셔닝 맵에선 하단 바가 없어 위·아래 18px 간격을 둔다 — 내용이 바닥 18px 선을 넘으면 패널 전체가 스크롤된다
                // (트렌드맵 패널엔 걸지 않는다).
                // 캔버스 안내 문구(z-10)·축 라벨보다 항상 위에 오도록 z-30을 명시한다(토스트 z-40이 그 위)
                className={
                  isPositioning
                    ? 'absolute top-4.5 right-5 z-30 max-h-[calc(100%-36px)] overflow-y-auto'
                    : 'absolute top-8 right-5 max-h-[calc(100%-144px)]'
                }
                {...toInformationRightSidebarProps(
                  SEED_POOL_MOCK_BLOCK_DETAIL,
                  detailBookmarked,
                  blockComments,
                  markDeleted
                )}
                onBookmarkClick={() => setDetailBookmarked((prev) => !prev)}
                onClose={() => setSelectedSeedId(null)}
                onCommentSubmit={handleCommentSubmit}
              />
            )}
            {viewType === 'trendMap' && isCommentPanelOpen && (
              // InformationRightSidebar와 같은 우측 상단 슬롯을 상호 배타적으로 공유한다
              <CommentCardRightSidebar
                viewType={viewType}
                comments={commentItems}
                onClose={() => setIsCommentPanelOpen(false)}
                className="absolute top-8 right-5 max-h-[calc(100%-144px)]"
              />
            )}
            {viewType === 'trendMap' && isBookmarkPanelOpen && (
              // InformationRightSidebar·CommentCardRightSidebar와 같은 우측 상단 슬롯을 상호 배타적으로 공유한다
              <BookmarkRightSidebar
                viewType={viewType}
                bookmarks={bookmarkItems}
                count={bookmarkCount}
                searchValue={bookmarkSearchValue}
                onSearchChange={setBookmarkSearchValue}
                onClose={() => setIsBookmarkPanelOpen(false)}
                className="absolute top-8 right-5 max-h-[calc(100%-144px)]"
              />
            )}
            {viewType === 'trendMap' && isRecentViewPanelOpen && (
              // InformationRightSidebar·CommentCardRightSidebar·BookmarkRightSidebar와 같은 우측 상단 슬롯을 상호 배타적으로 공유한다
              <ViewCardRightSidebar
                viewType={viewType}
                items={recentViewItems}
                onClose={() => setIsRecentViewPanelOpen(false)}
                className="absolute top-8 right-5 max-h-[calc(100%-144px)]"
              />
            )}
          </div>
          {viewType === 'list' && selectedListItemId != null && (
            <InformationRightSidebar
              // 항목이 바뀌면 열려 있던 상세 화면·코멘트 입력 상태가 남지 않도록 리마운트한다
              key={selectedListItemId}
              variant="list"
              // 목록 쪽과 완전히 같은 애니메이션(속성·시간)을 써서 두 요소가 한 동작처럼 보이게 한다
              className="h-full w-[501px] shrink-0 animate-[seed-pool-fade-in_100ms_ease-out]"
              {...toInformationRightSidebarProps(
                SEED_POOL_MOCK_BLOCK_DETAIL,
                detailBookmarked,
                blockComments,
                markDeleted
              )}
              onBookmarkClick={() => setDetailBookmarked((prev) => !prev)}
              onClose={() => setSelectedListItemId(null)}
              onCommentSubmit={handleCommentSubmit}
            />
          )}
          {viewType === 'list' && isCommentPanelOpen && (
            // 상세 패널과 같은 슬롯을 상호 배타적으로 공유한다 — 떠있는 카드가 아니라 실제 폭을 차지한다
            <CommentCardRightSidebar
              viewType={viewType}
              comments={commentItems}
              onClose={() => setIsCommentPanelOpen(false)}
              className="shrink-0 animate-[seed-pool-fade-in_100ms_ease-out]"
            />
          )}
          {viewType === 'list' && isBookmarkPanelOpen && (
            // 상세 패널과 같은 슬롯을 상호 배타적으로 공유한다 — 떠있는 카드가 아니라 실제 폭을 차지한다
            <BookmarkRightSidebar
              viewType={viewType}
              bookmarks={bookmarkItems}
              count={bookmarkCount}
              searchValue={bookmarkSearchValue}
              onSearchChange={setBookmarkSearchValue}
              onClose={() => setIsBookmarkPanelOpen(false)}
              className="shrink-0 animate-[seed-pool-fade-in_100ms_ease-out]"
            />
          )}
          {viewType === 'list' && isRecentViewPanelOpen && (
            // 상세 패널과 같은 슬롯을 상호 배타적으로 공유한다 — 떠있는 카드가 아니라 실제 폭을 차지한다
            <ViewCardRightSidebar
              viewType={viewType}
              items={recentViewItems}
              onClose={() => setIsRecentViewPanelOpen(false)}
              className="shrink-0 animate-[seed-pool-fade-in_100ms_ease-out]"
            />
          )}
        </div>
      </div>
    </div>
  );
}
