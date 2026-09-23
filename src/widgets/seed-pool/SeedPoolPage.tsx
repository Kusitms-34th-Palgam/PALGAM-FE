import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { getRouteApi } from '@tanstack/react-router';
import { Dialog } from '@/components/Dialog';
import { Toast } from '@/components/Toast';
import type { BottomBarMode } from '@/hooks/useBottomBarMode';
import { useDebouncedSearch } from '@/hooks/useDebouncedSearch';
import { useDeferredDeleteBookmarks } from '@/hooks/useDeferredDeleteBookmarks';
import { useDeferredDeleteComments } from '@/hooks/useDeferredDeleteComments';
import { useToggleBlockBookmark } from '@/hooks/mutations/block/useToggleBlockBookmark';
import { useCreateComment } from '@/hooks/mutations/comment/useCreateComment';
import { useCreatePositioningMap } from '@/hooks/mutations/positioningMap/useCreatePositioningMap';
import { useDeletePositioningMap } from '@/hooks/mutations/positioningMap/useDeletePositioningMap';
import { usePositioningMapPreview } from '@/hooks/mutations/positioningMap/usePositioningMapPreview';
import { useRenamePositioningMap } from '@/hooks/mutations/positioningMap/useRenamePositioningMap';
import { useComments } from '@/hooks/queries/comment/useComments';
import { useBlockDetail } from '@/hooks/queries/block/useBlockDetail';
import { usePrefetchBlockDetail } from '@/hooks/queries/block/usePrefetchBlockDetail';
import { useBlocks } from '@/hooks/queries/block/useBlocks';
import { useBookmarks } from '@/hooks/queries/bookmark/useBookmarks';
import { useMegatrends } from '@/hooks/queries/megatrend/useMegatrends';
import { usePositioningMapDetail } from '@/hooks/queries/positioningMap/usePositioningMapDetail';
import { usePositioningMaps } from '@/hooks/queries/positioningMap/usePositioningMaps';
import { useRecentViews } from '@/hooks/queries/user/useRecentViews';
import { usePositioningMapPanel } from '@/hooks/usePositioningMapPanel';
import type { BusinessDivision } from '@/types/businessDivision';
import type {
  PositioningMapPreviewBlock,
  PositioningMapSummary,
} from '@/types/positioningMaps/positioningMaps';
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
  filterBlocksByMegatrend,
  matchesSearchKeyword,
  resolveBusinessView,
  resolveMegatrendView,
  resolveSavedMapEditKind,
  resolveSelectedBlockItems,
  sortByLatestAnalyzed,
  toCommentItems,
  toInformationRightSidebarProps,
  toPositioningMapPreviewBlocks,
  toRecentViewCardProps,
} from './helpers';
import { InformationRightSidebar } from './InformationRightSidebar';
import { PositioningMapCanvas } from './positioning/PositioningMapCanvas';
import { PositioningMapEmptyView } from './positioning/PositioningMapEmptyView';
import {
  PositioningMapLeftSidebar,
  type MapTab,
  type SavedMapItem,
} from './positioning/PositioningMapLeftSidebar';
import { ComponentListSkeleton } from './skeleton/ComponentListSkeleton';
import { SideFilter } from './SideFilter';
import { TrendMap, type TrendMapHandle } from './TrendMap';
import { ViewCardRightSidebar } from './ViewCardRightSidebar';

// InformationRightSidebar(trendMap variant) w-[501px] + right-5(20px)와 맞춰둔다 — 하나가 바뀌면 같이 바꿔야 한다
const DETAIL_PANEL_RESERVED_WIDTH = 521;

// 블록 목록 API 응답 예시의 기본 페이지 크기(size: 20)에 맞춘 값
const LIST_PAGE_SIZE = 20;

// 트렌드맵은 전체 블록을 한 화면에 배치하므로 한 번에 가져온다
const TREND_MAP_FETCH_SIZE = 100;

// 저장 완료 토스트 자동 숨김 시간
const SAVE_TOAST_DURATION_MS = 3000;

// 저장 맵 편집 중 최소 블록 개수 안내 — 다른 토스트보다 바닥에서 더 띄운다(아래 렌더부 참고)
const MIN_BLOCKS_TOAST_TEXT = '블록을 2개 이상 선택해야 저장할 수 있습니다.';

// 라우트 파일이 이 위젯을 import하므로 Route를 직접 import하면 순환된다
const seedPoolRoute = getRouteApi('/_app/seed-pool');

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
  const {
    data: blockData,
    isPending: isBlocksPending,
    isError: isBlocksError,
  } = useBlocks({
    size: TREND_MAP_FETCH_SIZE,
  });
  const seeds = useMemo(() => blockData?.items ?? [], [blockData]);
  // 트렌드맵이 기본이라 view가 없으면 트렌드맵이다. 포지셔닝 맵은 트렌드맵 위에서 열린다
  const isPositioning = viewParam === 'positioning';
  const viewType: ViewType = viewParam === 'list' ? 'list' : 'trendMap';
  const [selectedBlockId, setSelectedBlockId] = useState<number | null>(null);
  const { data: blockDetail } = useBlockDetail(selectedBlockId);
  const prefetchBlockDetail = usePrefetchBlockDetail();
  const [detailBookmarked, setDetailBookmarked] = useState(false);
  // 블록 상세 응답의 bookmarked를 초기값으로 쓰고, 클릭 시 토글은 로컬에서 낙관적으로 반영한다 —
  // 응답이 바뀔 때(블록 전환·최초 로드)마다 다시 동기화한다
  const [prevBlockDetail, setPrevBlockDetail] = useState(blockDetail);
  if (prevBlockDetail !== blockDetail) {
    setPrevBlockDetail(blockDetail);
    setDetailBookmarked(blockDetail?.bookmarked ?? false);
  }
  const [isCommentPanelOpen, setIsCommentPanelOpen] = useState(false);
  const [isBookmarkPanelOpen, setIsBookmarkPanelOpen] = useState(false);
  const [isRecentViewPanelOpen, setIsRecentViewPanelOpen] = useState(false);
  const {
    input: bookmarkSearchValue,
    setInput: setBookmarkSearchValue,
    keyword: bookmarkSearchKeyword,
  } = useDebouncedSearch();
  const { data: commentData } = useComments();
  // 선택 블록이 없으면 blockId가 빠져 전체 코멘트 쿼리와 같은 키가 된다 — 이때 결과는 상세 패널이 안 떠서 쓰이지 않는다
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
  const { data: bookmarksData } = useBookmarks();
  const bookmarks = useMemo(() => bookmarksData?.items ?? [], [bookmarksData]);
  const bookmarkTotalCount = bookmarksData?.totalCount ?? 0;
  // 북마크 패널의 해제는 화면에서만 먼저 표시하고(다시 누르면 취소), 패널이 닫히면 서버로 한꺼번에 보낸다
  const {
    pendingIds: unbookmarkedIds,
    markDeleted: markUnbookmarked,
    unmarkDeleted: unmarkUnbookmarked,
  } = useDeferredDeleteBookmarks(isBookmarkPanelOpen);
  const { data: recentViewsData } = useRecentViews();
  const [recentViews, setRecentViews] = useState<RecentView[]>([]);
  // 쿼리 데이터가 바뀔 때 로컬 편집 가능한 상태로 동기화한다 — effect로 하면 렌더가 한 번 더
  // 걸린다(react-hooks/set-state-in-effect). usePositioningMapPanel과 같은 렌더 중 조정 패턴.
  const [prevRecentViewsData, setPrevRecentViewsData] =
    useState(recentViewsData);
  if (prevRecentViewsData !== recentViewsData) {
    setPrevRecentViewsData(recentViewsData);
    if (recentViewsData) setRecentViews(recentViewsData);
  }
  const toggleBlockBookmark = useToggleBlockBookmark();
  // 상세 패널은 최근 본 패널과 같은 방식 — 클릭 즉시 등록·해제 API를 호출한다
  const handleDetailBookmarkClick = () => {
    if (selectedBlockId == null) return;
    toggleBlockBookmark(selectedBlockId, detailBookmarked, {
      onSuccess: () => setDetailBookmarked((prev) => !prev),
    });
  };
  const [bottomBarMode, setBottomBarMode] = useState<BottomBarMode>('view');
  const isPositioningMapCreated =
    bottomBarMode === 'mapEdit' || bottomBarMode === 'mapEditAddBlock';
  // BottomBar(MapEditBar)와 좌측 사이드바 제목 입력란이 함께 편집하는 단일 상태 —
  // 어느 한쪽이 다른 쪽 내부 상태를 ref로 왕복시키면 지연이 생겨 한글 조합이 깨진다
  const [mapName, setMapName] = useState('');
  // 사이드바에서 체크 해제한(저장 제외) 블록 id — 저장 시 대상에서 뺀다
  const [uncheckedIds, setUncheckedIds] = useState<Set<number>>(new Set());
  const { data: positioningMapsData } = usePositioningMaps();
  const savedMaps = positioningMapsData?.maps ?? [];
  const [saveToastText, setSaveToastText] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] =
    useState<PositioningMapSummary | null>(null);
  const { mutate: deletePositioningMap } = useDeletePositioningMap();
  const handleConfirmDelete = () => {
    if (!deleteTarget) return;
    deletePositioningMap(deleteTarget.id, {
      onSuccess: () => setDeleteTarget(null),
    });
  };
  // 저장 직후 상세 화면(SavedMapHeader)의 "편집" — 'addingBlocks'는 편집 중에만 의미가
  // 있는 하위 상태라 한 값으로 묶는다(편집 중이 아닌데 블록 추가 중인 조합은 애초에 표현 불가).
  const [editSavedMapView, setEditSavedMapView] = useState<
    'none' | 'editing' | 'addingBlocks'
  >('none');
  const isEditingSavedMap = editSavedMapView !== 'none';
  const isAddingBlocks = editSavedMapView === 'addingBlocks';
  // 서버에 저장된 맵을 GET으로 다시 불러오지 않고, 방금 저장에 쓴 이름·블록 id를 스냅샷으로
  // 들고 있다가 편집 후 커밋 시점에 스냅샷과 비교해서만 실제 API를 호출한다(commitSavedMapEdit 참고)
  const [savedMapSnapshot, setSavedMapSnapshot] = useState<{
    id: number;
    name: string;
    blockIds: Set<number>;
  } | null>(null);
  const { mutate: renamePositioningMap } = useRenamePositioningMap();
  const mapRef = useRef<TrendMapHandle>(null);
  const listScrollRef = useRef<HTMLDivElement>(null);
  const {
    bottomBarRef,
    selectedBlockIds,
    toggleBlock: togglePositioningBlock,
    clearSelection: clearPositioningSelection,
    startSelecting: startPositioningSelection,
    close: closePositioningPanel,
    backToSelection: backToPositioningSelection,
  } = usePositioningMapPanel(isPositioning);

  // 저장 맵 탭 여부와 그 탭에서 열람 중인 맵 id(viewingMapId)는 URL(`tab`, `map`)에서 온다
  const positioningMapTab: MapTab =
    tabParam === 'saved' ? 'savedMap' : 'positioningMap';
  const viewingMap =
    isPositioning &&
    !isPositioningMapCreated &&
    positioningMapTab === 'savedMap'
      ? savedMaps.find((map) => String(map.id) === viewingMapId)
      : undefined;
  const { data: viewingMapDetail } = usePositioningMapDetail(viewingMap?.id);
  // 저장 완료 직후이거나 저장 맵을 열람 중일 때 — 캔버스 블록 클릭(상세 패널)이 동작한다
  const isPositioningCanvasInteractive =
    bottomBarMode === 'mapEditAddBlock' || viewingMap !== undefined;
  const savedMapItems: SavedMapItem[] = savedMaps.map((map) => ({
    id: String(map.id),
    title: map.name,
    date: formatDate(map.createdAt),
    signal: map.blockCount,
    divisionCounts: map.divisionCounts,
    selected: map.id === viewingMap?.id,
    onDetailClick: () => {
      navigate({ search: (prev) => ({ ...prev, map: String(map.id) }) });
      setSelectedBlockId(null);
    },
    onDeleteClick: () => setDeleteTarget(map),
  }));

  useEffect(() => {
    if (!saveToastText) return;
    const timer = setTimeout(
      () => setSaveToastText(null),
      SAVE_TOAST_DURATION_MS
    );
    return () => clearTimeout(timer);
  }, [saveToastText]);

  // 사이드바에서 체크 해제한 블록을 뺀 저장 대상 id — 맵 저장(handleCreateMap)과
  // 캔버스 렌더링이 같은 정의를 공유해야 저장본과 화면이 어긋나지 않는다
  const checkedSelectedBlockIds = useMemo(
    () => [...selectedBlockIds].filter((id) => !uncheckedIds.has(id)),
    [selectedBlockIds, uncheckedIds]
  );

  const { mutate: previewPositioningMap } = usePositioningMapPreview();
  const [positioningMapPreviewBlocks, setPositioningMapPreviewBlocks] =
    useState<PositioningMapPreviewBlock[]>([]);
  // 선택이 짧은 간격으로 여러 번 바뀌면 겹친 요청 중 먼저 보낸 쪽이 나중에 응답할 수 있다 —
  // 응답을 반영할 때 그사이 더 최신 요청이 나가지 않았는지 확인해 오래된 응답이 최신 선택을
  // 덮어쓰지 않게 한다.
  const previewRequestIdRef = useRef(0);
  // 맵 생성 화면을 벗어나면 미리보기를 비운다 — 다음 "만들기" 때 새 응답이 오기 전까지
  // 이전 선택의 블록이 캔버스에 잠깐 보이는 것을 막는다 (렌더 중 상태 조정 패턴)
  const [prevIsPositioningMapCreated, setPrevIsPositioningMapCreated] =
    useState(isPositioningMapCreated);
  if (prevIsPositioningMapCreated !== isPositioningMapCreated) {
    setPrevIsPositioningMapCreated(isPositioningMapCreated);
    if (!isPositioningMapCreated) setPositioningMapPreviewBlocks([]);
  }
  // relativeX/Y는 선택 집합과 무관한 절대값이라(§ helpers.ts 주석 참고) 체크박스 토글(uncheckedIds)로는
  // 다시 조회할 필요가 없다 — selectedBlockIds(실제 선택 변화)에만 반응한다. 토글마다 재조회하면
  // 겹친 요청 중 오래된 응답이 최신 응답을 덮어써 캔버스가 깜빡이는 문제가 있었다. 체크 해제된
  // 블록은 아래 blocks prop에서 uncheckedIds로 걸러 렌더에서만 뺀다.
  useEffect(() => {
    if (!isPositioningMapCreated || selectedBlockIds.size === 0) return;
    const requestId = ++previewRequestIdRef.current;
    previewPositioningMap(
      { blockIds: [...selectedBlockIds] },
      {
        onSuccess: (data) => {
          if (requestId === previewRequestIdRef.current)
            setPositioningMapPreviewBlocks(data.blocks);
        },
      }
    );
  }, [isPositioningMapCreated, selectedBlockIds, previewPositioningMap]);

  const { mutate: createPositioningMap } = useCreatePositioningMap();

  const handleCreateMap = (name: string, onSuccess: () => void) => {
    // 만들기 버튼은 2개 이상일 때만 열리지만, 생성 중 사이드바 체크 해제로 1개 이하가 될 수 있다
    if (checkedSelectedBlockIds.length < 2) {
      setSaveToastText(MIN_BLOCKS_TOAST_TEXT);
      return;
    }
    createPositioningMap(
      { name, blockIds: checkedSelectedBlockIds },
      {
        onSuccess: (data) => {
          setSaveToastText(`[${data.name}]을 저장했습니다.`);
          setSavedMapSnapshot({
            id: data.id,
            name: data.name,
            blockIds: new Set(checkedSelectedBlockIds),
          });
          onSuccess();
        },
      }
    );
  };

  // 받아둔 북마크 목록을 헤더 검색과 같은 기준(title·keywords)으로 프론트에서 거른다
  const searchedBookmarks = useMemo(
    () =>
      bookmarkSearchKeyword
        ? bookmarks.filter((bookmark) =>
            matchesSearchKeyword(bookmark, bookmarkSearchKeyword)
          )
        : bookmarks,
    [bookmarks, bookmarkSearchKeyword]
  );
  const bookmarkItems = useMemo(
    () =>
      searchedBookmarks.map((bookmark) => {
        const isUnbookmarked = unbookmarkedIds.has(bookmark.id);
        return {
          id: String(bookmark.id),
          businessDivision: bookmark.businessDivision,
          title: bookmark.title,
          hashtags: bookmark.keywords,
          overallScore: bookmark.overallScore,
          assessmentNotice: bookmark.assessmentNotice,
          bookmarked: !isUnbookmarked,
          onBookmarkClick: () =>
            isUnbookmarked
              ? unmarkUnbookmarked(bookmark.id)
              : markUnbookmarked(bookmark.id),
        };
      }),
    [searchedBookmarks, unbookmarkedIds, markUnbookmarked, unmarkUnbookmarked]
  );

  // 해제 표시한 항목은 패널이 닫힐 때까지 서버에 반영되지 않으므로 화면에서 먼저 뺀다.
  // 검색 중에는 전체 개수 대신 검색 결과 개수를 보여준다.
  const bookmarkCount = bookmarkSearchKeyword
    ? searchedBookmarks.filter((bookmark) => !unbookmarkedIds.has(bookmark.id))
        .length
    : Math.max(bookmarkTotalCount - unbookmarkedIds.size, 0);

  const recentViewItems = useMemo(
    () =>
      recentViews.map((recentView) => ({
        id: String(recentView.blockId),
        ...toRecentViewCardProps(recentView),
        // 해제해도 목록에서 사라지지 않아 단건으로 바로 서버에 보내고, 성공하면 아이콘 상태를 바꾼다
        onIconClick: () => {
          toggleBlockBookmark(recentView.blockId, recentView.isBookmarked, {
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
    [recentViews, toggleBlockBookmark]
  );
  // "최근 본" 칩용 — 같은 목록을 PositioningMapLeftSidebar의 SelectedBlockItem 형태로 변환
  // (date·bookmarked가 여분으로 딸려가지만 SelectedBlockItem엔 없는 필드라 그냥 무시된다)
  const recentBlockItems = useMemo(
    () =>
      recentViews.map((recentView) => ({
        id: recentView.blockId,
        ...toRecentViewCardProps(recentView),
      })),
    [recentViews]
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
    setSelectedBlockId(null);
  };

  const handleBookmarkClick = () => {
    const willOpen = !isBookmarkPanelOpen;
    closeAllPanels();
    if (willOpen) setIsBookmarkPanelOpen(true);
    setSelectedBlockId(null);
  };

  const handleRecentViewClick = () => {
    const willOpen = !isRecentViewPanelOpen;
    closeAllPanels();
    if (willOpen) setIsRecentViewPanelOpen(true);
    setSelectedBlockId(null);
  };

  // 헤더 검색 — 이미 받아둔 seeds(최대 100개)를 title·keywords로 거른다.
  const {
    input: searchInput,
    setInput: setSearchInput,
    keyword: searchKeyword,
    clear: clearSearchInput,
  } = useDebouncedSearch();
  // 검색어가 바뀌면 리스트를 1페이지부터 보여준다 (아래 filterKey와 같은 렌더 중 상태 조정 패턴)
  const [prevSearchKeyword, setPrevSearchKeyword] = useState(searchKeyword);
  if (prevSearchKeyword !== searchKeyword) {
    setPrevSearchKeyword(searchKeyword);
    setCurrentPage(1);
  }
  // 코멘트 링크로 이동할 때 호출 — 위 페이지 초기화가 이동할 페이지를 덮어쓰지 않게 prev도 맞춰둔다
  const clearSearch = () => {
    clearSearchInput();
    setPrevSearchKeyword('');
  };
  const searchedSeeds = useMemo(
    () =>
      searchKeyword
        ? seeds.filter((seed) => matchesSearchKeyword(seed, searchKeyword))
        : seeds,
    [seeds, searchKeyword]
  );

  // packSeedPool은 초선형이라 페이지네이션·카운트 리렌더마다 다시 돌지 않게 memo한다
  const view = useMemo(
    () => resolveBusinessView(cat ? [cat] : [], searchedSeeds),
    [cat, searchedSeeds]
  );
  const megatrendView = useMemo(
    () => resolveMegatrendView(mt, megatrends, blockData && searchedSeeds),
    [mt, megatrends, blockData, searchedSeeds]
  );
  // 메가트렌드 뷰와 같은 목록·같은 매칭으로 세야 뱃지 숫자와 클릭 후 보이는 블록 수가 일치한다
  const megatrendCounts = useMemo(
    () =>
      Object.fromEntries(
        (megatrends ?? []).map(({ id, name }) => [
          id,
          filterBlocksByMegatrend(searchedSeeds, name).length,
        ])
      ),
    [megatrends, searchedSeeds]
  );
  // 사업부 뷰·메가트렌드 뷰는 같은 프레임으로 그린다
  const trendFrame = view
    ? { id: view.unit.id, label: view.unit.label, seeds: view.seeds }
    : megatrendView;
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
    setSelectedBlockId(null);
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
  const handleEditSavedMap = () => {
    setSelectedBlockId(null);
    closeAllPanels();
    setEditSavedMapView('editing');
  };
  // MapEditAddBlockBar의 "추가 블록 선택" — 캔버스를 트렌드맵으로 돌려 블록을 더 고르게 한다.
  // 상세 패널이 열려 있었다면(캔버스 블록 클릭) 뒤에 트렌드맵이 보이므로 함께 닫는다.
  const handleAddBlocks = () => {
    setSelectedBlockId(null);
    setEditSavedMapView('addingBlocks');
  };

  // 스냅샷과 현재 상태를 resolveSavedMapEditKind로 비교해 실제 변경이 있을 때만 API를
  // 호출한다 — 블록 구성이 바뀌면(PATCH가 지원 안 함) POST로 재생성 후 성공했을 때만 기존
  // 맵을 DELETE(순서 중요 — 재생성 실패 시 기존 맵을 잃지 않는다). 커밋 결과(또는 변경이
  // 없으면 기존 스냅샷 그대로)를 onDone으로 넘긴다.
  const commitSavedMapEdit = (
    onDone: (snapshot: NonNullable<typeof savedMapSnapshot>) => void
  ) => {
    if (!savedMapSnapshot) return;
    const nextName = mapName.trim() || savedMapSnapshot.name;
    const kind = resolveSavedMapEditKind(
      { name: nextName, blockIds: checkedSelectedBlockIds },
      savedMapSnapshot
    );

    if (kind === 'blocks') {
      // 포지셔닝 맵 생성과 같은 최소 개수 조건(2개) — 체크 해제로 1개 이하가 되면 백엔드가
      // 거부하므로 요청을 보내지 않고 기존 맵을 그대로 둔다
      if (checkedSelectedBlockIds.length < 2) {
        setSaveToastText(MIN_BLOCKS_TOAST_TEXT);
        return;
      }
      createPositioningMap(
        { name: nextName, blockIds: checkedSelectedBlockIds },
        {
          onSuccess: (data) => {
            deletePositioningMap(savedMapSnapshot.id, {
              // 재생성은 이미 끝나 화면은 새 맵을 가리키므로, 구맵 삭제 실패는 구맵이 목록에
              // 중복으로 남는다는 뜻이다 — 저장 맵 목록에서 직접 지울 수 있게 안내한다
              onError: () =>
                alert(
                  `[${savedMapSnapshot.name}] 이전 맵 삭제에 실패해 저장 맵 목록에 중복으로 남아 있습니다. 목록에서 직접 삭제해 주세요.`
                ),
            });
            onDone({
              id: data.id,
              name: data.name,
              blockIds: new Set(checkedSelectedBlockIds),
            });
          },
        }
      );
      return;
    }
    if (kind === 'name') {
      renamePositioningMap(
        { mapId: savedMapSnapshot.id, name: nextName },
        {
          onSuccess: (data) => onDone({ ...savedMapSnapshot, name: data.name }),
        }
      );
      return;
    }
    onDone(savedMapSnapshot);
  };

  // MapEditAddBlockBar의 "맵 저장" — 편집 내용을 커밋하고 토스트를 띄운 뒤, 저장 맵 탭으로
  // 나가지 않고 상세(읽기 전용, 블록 클릭 가능) 화면으로 돌아간다.
  const handleSaveEditedMap = () => {
    commitSavedMapEdit((snapshot) => {
      setSavedMapSnapshot(snapshot);
      setMapName(snapshot.name);
      setEditSavedMapView('none');
      setSelectedBlockId(null);
      setSaveToastText(`[${snapshot.name}]을 저장했습니다.`);
    });
  };

  // 맵 저장 직후 상세 패널(SavedMapHeader)의 "뒤로가기" — 포지셔닝은 유지한 채(전체 닫기와
  // 달리 view=positioning을 지우지 않는다) 저장 맵 탭으로 돌아간다. mapEditAddBlock 단계가
  // 아니면(사이드바 X 버튼 등) 기존처럼 포지셔닝 전체를 닫는다. 편집 중이었다면 나가기 전에
  // 커밋도 함께 한다(핸들러 자체의 종료 동작은 기다리지 않는다). 저장 맵 탭에선 방금 저장한
  // 맵을 열어 두고, 블록 변경으로 재생성돼 id가 바뀌면 커밋 완료 후 새 id로 다시 연다.
  const handleClosePositioningPanel = () => {
    setSelectedBlockId(null);
    if (bottomBarMode !== 'mapEditAddBlock') {
      closePositioningPanel();
      return;
    }
    const openSavedMap = (id?: number) =>
      navigate({
        search: (prev) => ({
          ...prev,
          tab: 'saved',
          map: id == null ? undefined : String(id),
        }),
      });
    if (isEditingSavedMap) {
      commitSavedMapEdit((snapshot) => {
        if (snapshot.id !== savedMapSnapshot?.id) openSavedMap(snapshot.id);
      });
    }
    setEditSavedMapView('none');
    setSavedMapSnapshot(null);
    clearPositioningSelection();
    setUncheckedIds((prev) => (prev.size === 0 ? prev : new Set()));
    setMapName('');
    backToPositioningSelection();
    openSavedMap(savedMapSnapshot?.id);
  };

  const handlePositioningTabChange = (tab: MapTab) => {
    navigate({
      search: (prev) => ({
        ...prev,
        tab: tab === 'savedMap' ? 'saved' : undefined,
        map: undefined,
      }),
    });
    setSelectedBlockId(null);
  };

  // 사업부가 바뀌면 이전 사업부 기준으로 보던 페이지가 아니라 1페이지부터 보여준다.
  // (렌더 중 상태 조정 패턴 — effect로 setState하면 리렌더가 한 번 더 발생한다)
  const filterKey = trendFrame?.id ?? 'all';
  const [prevFilterKey, setPrevFilterKey] = useState(filterKey);
  if (prevFilterKey !== filterKey) {
    setPrevFilterKey(filterKey);
    setCurrentPage(1);
  }

  const activeSeeds = trendFrame ? trendFrame.seeds : searchedSeeds;
  const totalPages = Math.max(
    Math.ceil(activeSeeds.length / LIST_PAGE_SIZE),
    1
  );
  // 필터로 페이지 수가 줄어도 currentPage가 범위를 벗어나 빈 화면이 되지 않게 클램프
  const safePage = Math.min(currentPage, totalPages);
  // 리스트는 최신 분석순으로 프론트에서 정렬한다
  const pagedListItems = useMemo(
    () =>
      sortByLatestAnalyzed(activeSeeds).slice(
        (safePage - 1) * LIST_PAGE_SIZE,
        safePage * LIST_PAGE_SIZE
      ),
    [activeSeeds, safePage]
  );
  // 응답이 오기 전(로딩)에는 빈 화면 문구를 띄우지 않는다
  const isListEmpty = blockData != null && pagedListItems.length === 0;
  // 선택한 블록이 필터로 숨겨지거나 리스트에서 현재 페이지 밖이면
  // 안 보이는 블록의 상세 패널이 계속 떠 있지 않게 선택을 해제한다
  if (
    selectedBlockId != null &&
    !(viewType === 'list' ? pagedListItems : activeSeeds).some(
      (block) => block.id === selectedBlockId
    )
  ) {
    setSelectedBlockId(null);
  }

  // 코멘트의 블록 링크 클릭 — 트렌드맵·리스트 뷰 어느 쪽이든 현재 뷰에서 그대로 해당 블록의 상세
  // 패널을 연다. 위 가드가 "안 보이는 블록"을 자동으로 닫아버리므로, 코멘트가 가리키는 블록이
  // 지금 필터·페이지에 안 걸려 있으면 필터를 풀고(seeds는 필터와 무관하게 이미 최대 100개를
  // 받아둔 상태) 리스트 페이지도 그 블록이 있는 쪽으로 옮긴다. seeds에도 없는 블록(최대 100개
  // 캡 밖)은 이 방법으로 해결이 안 되는 기존 한계다.
  const handleCommentBlockLinkClick = async (blockId: number) => {
    const isVisibleInCurrentFilter = activeSeeds.some(
      (seed) => seed.id === blockId
    );
    // 검색어만 빼고 cat/mt는 유지한 목록 — 검색어 때문에만 가려졌다면 cat/mt는 풀지 않는다
    const frameSeeds =
      (
        resolveBusinessView(cat ? [cat] : [], seeds) ??
        resolveMegatrendView(mt, megatrends, seeds)
      )?.seeds ?? seeds;
    const isInFrame = frameSeeds.some((seed) => seed.id === blockId);
    // 필터에 가려진 거라면 클라이언트가 이미 갖고 있는 seeds(최대 100개, 필터 무관) 기준으로 페이지를 계산한다
    const targetSeeds = isVisibleInCurrentFilter
      ? activeSeeds
      : isInFrame
        ? frameSeeds
        : seeds;
    if (!isVisibleInCurrentFilter) clearSearch();
    if (!isInFrame && (cat || mt)) {
      // filterKey 변경 감지(위 prevFilterKey 로직)가 1페이지로 되돌리지 않도록 미리 맞춰둔다
      setPrevFilterKey('all');
      // navigate()가 URL(cat/mt)에 반영되기 전에 selectedBlockId부터 설정하면, 아직 옛 필터로
      // 계산된 activeSeeds를 보는 위 가드가 "안 보이는 블록"으로 착각해 바로 닫아버린다 —
      // 필터가 실제로 풀린 뒤에 이어서 진행한다
      await handleCategoryChange(undefined);
    }
    if (viewType === 'list') {
      // 화면과 같은 정렬 순서로 찾아야 실제로 보이는 페이지와 어긋나지 않는다
      const index = sortByLatestAnalyzed(targetSeeds).findIndex(
        (seed) => seed.id === blockId
      );
      if (index >= 0) setCurrentPage(Math.floor(index / LIST_PAGE_SIZE) + 1);
    }
    setIsCommentPanelOpen(false);
    setSelectedBlockId(blockId);
  };

  const commentItems = toCommentItems(
    visibleComments,
    true,
    markDeleted,
    handleCommentBlockLinkClick
  );

  // ponytail: 144px = 상단 32px + (BottomBar 기본 높이 64px + bottom-4 16px + 여유 32px).
  // BottomBar 기본(뷰) 모드 높이 기준 — 선택 모드 등 더 높아지는 상태에서는 여백이 줄어든다.
  // 내용이 max-height를 넘으면 사이드바 내부 스크롤 영역이 스크롤된다.
  // 코멘트 팝오버는 body로 포털해 바깥 div의 overflow에 잘리지 않으므로 여기엔 overflow-y-auto를 걸지 않는다.
  // 포지셔닝 맵에선 하단 바가 없어 위·아래 18px 간격을 둔다 — 내용이 바닥 18px 선을 넘으면 패널 전체가 스크롤된다
  // (트렌드맵 패널엔 걸지 않는다).
  // 캔버스 안내 문구(z-10)·축 라벨보다 항상 위에 오도록 z-30을 명시한다(토스트 z-40이 그 위)
  const trendMapPanelClassName = isPositioning
    ? 'absolute top-4.5 right-5 z-30 max-h-[calc(100%-36px)] overflow-y-auto'
    : 'absolute top-8 right-5 max-h-[calc(100%-144px)]';

  return (
    // h-full 대신 h-screen — AppLayout 루트가 min-h-screen(하한선만 있음)이라 h-full로는 실제 높이가 확정되지 않는다.
    <div className="flex h-screen flex-col">
      <Header
        seedCount={
          searchKeyword ? searchedSeeds.length : (blockData?.totalCount ?? 0)
        }
        searchValue={searchInput}
        onSearchChange={setSearchInput}
        onReloadClick={() => window.location.reload()}
      />
      <div className="flex min-h-0 flex-1 bg-gray-200">
        {isPositioning ? (
          <PositioningMapLeftSidebar
            selectedBlocks={resolveSelectedBlockItems(
              selectedBlockIds,
              seeds,
              recentViews
            )}
            recentBlocks={recentBlockItems}
            signalPath="/seed-pool"
            onClose={handleClosePositioningPanel}
            activeTab={positioningMapTab}
            onTabChange={handlePositioningTabChange}
            onStartSelecting={startPositioningSelection}
            savedMaps={savedMapItems}
            isMapEditing={isPositioningMapCreated}
            isMapSaved={
              bottomBarMode === 'mapEditAddBlock' && !isEditingSavedMap
            }
            isEditingSavedMap={isEditingSavedMap}
            mapName={mapName}
            onMapNameChange={setMapName}
            onUncheckedIdsChange={setUncheckedIds}
            onBlockToggle={togglePositioningBlock}
            selectedBlockId={selectedBlockId}
            onEditClick={handleEditSavedMap}
          />
        ) : (
          <SideFilter
            megatrends={megatrends}
            isLoading={isMegatrendsPending}
            isError={isMegatrendsError}
            counts={megatrendCounts}
            selectedCategoryId={cat}
            onCategoryChange={handleCategoryChange}
            selectedMegatrendId={mt}
            onMegatrendChange={handleMegatrendChange}
            viewType={viewType}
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
                isPositioningMapCreated &&
                !(isEditingSavedMap && isAddingBlocks)
                  ? 'positioningMapCanvas'
                  : viewingMap
                    ? `positioningMapView-${viewingMap.id}`
                    : isPositioning && positioningMapTab === 'savedMap'
                      ? 'positioningMapEmpty'
                      : viewType === 'list'
                        ? 'list'
                        : `trendMap-${trendFrame?.id ?? 'all'}`
              }
              className={cn(
                'absolute inset-0 animate-[seed-pool-fade-in_150ms_ease-out]',
                viewType === 'list' && 'bg-background-normal'
              )}
            >
              {(isPositioningMapCreated &&
                !(isEditingSavedMap && isAddingBlocks)) ||
              viewingMap ? (
                <PositioningMapCanvas
                  blocks={
                    viewingMap
                      ? toPositioningMapPreviewBlocks(
                          viewingMapDetail?.blocks ?? []
                        )
                      : positioningMapPreviewBlocks.filter(
                          (block) => !uncheckedIds.has(block.blockId)
                        )
                  }
                  {...(isPositioningCanvasInteractive && {
                    selectedSeedId: selectedBlockId,
                    onSeedClick: setSelectedBlockId,
                    onEmptyClick: () => setSelectedBlockId(null),
                    panelReservedWidth: DETAIL_PANEL_RESERVED_WIDTH,
                  })}
                />
              ) : isPositioning && positioningMapTab === 'savedMap' ? (
                <PositioningMapEmptyView />
              ) : viewType === 'list' ? (
                <div
                  ref={listScrollRef}
                  // 빈 영역(행이 아닌 컨테이너 자체) 클릭 시에만 상세 패널을 닫는다 — 트렌드맵의 onEmptyClick과 동일한 의미.
                  onClick={(e) => {
                    if (e.target !== e.currentTarget) return;
                    setSelectedBlockId(null);
                  }}
                  className={cn(
                    'h-full overflow-y-auto pt-6 pb-20.75',
                    (isListEmpty || isBlocksError) &&
                      'flex items-center justify-center',
                    selectedBlockId != null ||
                      isCommentPanelOpen ||
                      isBookmarkPanelOpen ||
                      isRecentViewPanelOpen
                      ? 'px-16.5'
                      : 'px-40'
                  )}
                >
                  {isBlocksPending && <ComponentListSkeleton />}
                  {isBlocksError && (
                    <p className="text-body-4 text-foreground-secondary">
                      불러오지 못했습니다
                    </p>
                  )}
                  {isListEmpty && (
                    <p className="text-body-4 text-foreground-tetiary">
                      조회된 데이터가 없습니다.
                    </p>
                  )}
                  {pagedListItems.map((item) => (
                    <ComponentList
                      key={item.id}
                      businessDivision={item.businessDivision}
                      title={item.title}
                      score={item.overallScore}
                      hashtags={item.keywords}
                      // analyzedAt은 ISO datetime — 날짜 부분만 표시
                      date={item.analyzedAt.slice(0, 10)}
                      selected={item.id === selectedBlockId}
                      onClick={() => {
                        setSelectedBlockId(item.id);
                        closeAllPanels();
                      }}
                      onMouseEnter={() => prefetchBlockDetail(item.id)}
                    />
                  ))}
                </div>
              ) : (
                <TrendMap
                  ref={mapRef}
                  seeds={activeSeeds}
                  isLoading={isBlocksPending}
                  isError={isBlocksError}
                  layoutMode={trendFrame ? 'business' : undefined}
                  frame={
                    trendFrame
                      ? {
                          label: trendFrame.label,
                          count: trendFrame.seeds.length,
                        }
                      : undefined
                  }
                  selectedSeedId={selectedBlockId}
                  checkedIds={selectedBlockIds}
                  centerOnClick={!isPositioning}
                  onSeedHover={isPositioning ? undefined : prefetchBlockDetail}
                  onSeedClick={(id) => {
                    if (isPositioning) {
                      togglePositioningBlock(id);
                      return;
                    }
                    setSelectedBlockId(id);
                    closeAllPanels();
                  }}
                  onEmptyClick={() => setSelectedBlockId(null)}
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
                  setSelectedBlockId(null);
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
              isEditingSavedMap={isEditingSavedMap}
              onAddBlocks={handleAddBlocks}
              onFinishEditingSavedMap={handleSaveEditedMap}
              onCancelMapEdit={() => {
                clearPositioningSelection();
                // 체크 해제 상태도 같이 비운다
                setUncheckedIds((prev) => (prev.size === 0 ? prev : new Set()));
              }}
              className={cn(
                'absolute bottom-4 left-1/2 -translate-x-1/2',
                // 저장 맵 탭에서는 바텀바를 숨긴다. unmount 대신 display:none만
                isPositioning && positioningMapTab === 'savedMap' && 'hidden'
              )}
              selectedCount={selectedBlockIds.size}
              onClearSelection={clearPositioningSelection}
              currentPage={safePage}
              totalPages={totalPages}
              onPageChange={(page) => {
                setCurrentPage(page);
                listScrollRef.current?.scrollTo({ top: 0 });
              }}
              viewType={viewType}
              onViewTypeChange={handleViewTypeChange}
              isPositioning={isPositioning}
              onPositioningChange={handlePositioningChange}
              onFitView={() => mapRef.current?.resetView()}
              onZoomIn={() => mapRef.current?.zoomIn()}
              onZoomOut={() => mapRef.current?.zoomOut()}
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
                className={cn(
                  'absolute left-1/2 z-40 -translate-x-1/2',
                  saveToastText === MIN_BLOCKS_TOAST_TEXT
                    ? 'bottom-24'
                    : 'bottom-4'
                )}
              />
            )}
            {viewType === 'trendMap' &&
              selectedBlockId != null &&
              (blockDetail ? (
                <InformationRightSidebar
                  // 시드가 바뀌면 열려 있던 상세 화면·코멘트 입력 상태가 남지 않도록 리마운트한다
                  key={selectedBlockId}
                  variant="trendMap"
                  className={trendMapPanelClassName}
                  {...toInformationRightSidebarProps(
                    blockDetail,
                    detailBookmarked,
                    blockComments,
                    markDeleted
                  )}
                  onBookmarkClick={handleDetailBookmarkClick}
                  onClose={() => setSelectedBlockId(null)}
                  onCommentSubmit={handleCommentSubmit}
                />
              ) : (
                <InformationRightSidebar
                  key={selectedBlockId}
                  variant="trendMap"
                  isLoading
                  className={trendMapPanelClassName}
                />
              ))}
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
          {viewType === 'list' &&
            selectedBlockId != null &&
            (blockDetail ? (
              <InformationRightSidebar
                // 항목이 바뀌면 열려 있던 상세 화면·코멘트 입력 상태가 남지 않도록 리마운트한다
                key={selectedBlockId}
                variant="list"
                // 목록 쪽과 완전히 같은 애니메이션(속성·시간)을 써서 두 요소가 한 동작처럼 보이게 한다
                className="h-full w-[501px] shrink-0 animate-[seed-pool-fade-in_100ms_ease-out]"
                {...toInformationRightSidebarProps(
                  blockDetail,
                  detailBookmarked,
                  blockComments,
                  markDeleted
                )}
                onBookmarkClick={handleDetailBookmarkClick}
                onClose={() => setSelectedBlockId(null)}
                onCommentSubmit={handleCommentSubmit}
              />
            ) : (
              <InformationRightSidebar
                key={selectedBlockId}
                variant="list"
                isLoading
                className="h-full w-[501px] shrink-0 animate-[seed-pool-fade-in_100ms_ease-out]"
              />
            ))}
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
      {deleteTarget &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
            onClick={() => setDeleteTarget(null)}
          >
            <div onClick={(e) => e.stopPropagation()}>
              <Dialog
                type="SolidButton"
                title={`[${deleteTarget.name}]을 삭제할까요?`}
                description="삭제된 포지셔닝 맵은 복구할 수 없습니다."
                onClose={() => setDeleteTarget(null)}
                confirmText="삭제"
                onConfirm={handleConfirmDelete}
              />
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
