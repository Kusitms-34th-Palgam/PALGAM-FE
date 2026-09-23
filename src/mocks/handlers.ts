import { http, HttpResponse } from 'msw';
import type { HttpHandler } from 'msw';
import type { BusinessDivision } from '@/types/businessDivision';
import type {
  CreateBlockBookmarkResponse,
  DeleteBlockBookmarkResponse,
} from '@/types/blocks/blockBookmark';
import type { BookmarkListResponse } from '@/types/bookmarks/bookmarks';
import type {
  CommentListResponse,
  CreateCommentResponse,
  DeleteCommentResponse,
} from '@/types/comments/comments';
import type { BlockDetailResponse } from '@/types/blocks/blockDetail';
import type { BlockListItem, BlockListResponse } from '@/types/blocks/blocks';
import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';
import type { ChannelCategoryHeatmapResponse } from '@/types/dashboard/channelCategoryHeatmap';
import type { CumulativeTrendResponse } from '@/types/dashboard/cumulativeTrend';
import type { MegatrendListResponse } from '@/types/megatrend/megatrend';
import type {
  DeletePositioningMapResponse,
  PositioningMapCreateRequest,
  PositioningMapCreateResponse,
  PositioningMapDetailResponse,
  PositioningMapListResponse,
  PositioningMapPreviewBlock,
  PositioningMapPreviewRequest,
  PositioningMapPreviewResponse,
  PositioningMapRenameRequest,
  PositioningMapRenameResponse,
  PositioningMapSavedBlock,
  PositioningMapSummary,
} from '@/types/positioningMaps/positioningMaps';
import type { RecentViewListResponse } from '@/types/users/recentViews';
import type { User } from '@/types/user';

// 시연용 테스트 계정 — 백엔드 미완성 구간을 API 문서 기준 요청/응답 형태로 목킹
const TEST_PASSWORD = 'palgam1234!';

function delaySeconds(seconds: number) {
  return new Promise((resolve) => setTimeout(resolve, seconds * 1000));
}

// GET /positioning-maps·GET /positioning-maps/{mapId}가 POST /positioning-maps로 저장한 맵을
// 그대로 돌려주도록 누적한다.
let mockPositioningMaps: PositioningMapSummary[] = [];
let mockPositioningMapBlocks = new Map<number, PositioningMapSavedBlock[]>();
export function resetMockPositioningMaps() {
  mockPositioningMaps = [];
  mockPositioningMapBlocks = new Map();
}

export const MOCK_BLOCK_LIST_ITEMS: BlockListItem[] = [
  {
    id: 45,
    title: 'Breville Oracle 커피 자동화',
    summary:
      '검증된 인용으로 Pain, Product, Technology 축을 판정한 발굴 후보다. 조사 우선순위 54.76 (측정 가중치 0.70). 완결된 사업성 점수가 아니다.',
    businessDivision: 'KITCHEN_SOLUTION',
    megaTrends: [{ code: 'PREMIUM_CARE', name: '프리미엄 케어' }],
    relationType: null,
    keywords: ['coffee', '전자동', '자동추출'],
    overallScore: 54.76,
    coverage: 0.7,
    scoreStatus: 'PARTIAL',
    bookmarked: true,
    commentCount: 0,
    analyzedAt: '2026-09-15T14:54:39.358296Z',
  },
  {
    id: 41,
    title: 'Veilexor 양동이 세탁 장치',
    summary:
      '검증된 인용으로 Pain, Product 축을 판정한 발굴 후보다. 조사 우선순위 50.00 (측정 가중치 0.55). 완결된 사업성 점수가 아니다.',
    businessDivision: 'LIVING_SOLUTION',
    megaTrends: [
      { code: 'SMALL_SPACE', name: '소형 주거·공간 효율' },
      { code: 'SINGLE_PERSON', name: '1인 가구' },
    ],
    relationType: null,
    keywords: ['laundry', '휴대용세탁', '양동이세탁', '여행용세탁'],
    overallScore: 50,
    coverage: 0.55,
    scoreStatus: 'PARTIAL',
    bookmarked: false,
    commentCount: 1,
    analyzedAt: '2026-09-15T14:54:39.358296Z',
  },
  {
    id: 42,
    title: 'Neakasa 흡입 스티머',
    summary:
      '검증된 인용으로 Pain, Product, Technology 축을 판정한 발굴 후보다. 조사 우선순위 42.86 (측정 가중치 0.70). 완결된 사업성 점수가 아니다.',
    businessDivision: 'LIVING_SOLUTION',
    megaTrends: [{ code: 'PREMIUM_CARE', name: '프리미엄 케어' }],
    relationType: null,
    keywords: ['garment_care', '흡입스티머', '진공스티머', '석션스티머'],
    overallScore: 42.86,
    coverage: 0.7,
    scoreStatus: 'PARTIAL',
    bookmarked: false,
    commentCount: 7,
    analyzedAt: '2026-09-15T14:54:39.358296Z',
  },
  {
    id: 35,
    title: 'Roborock Saros Z70 기계팔 청소기',
    summary:
      '검증된 인용으로 Pain, Product, Technology 축을 판정한 발굴 후보다. 조사 우선순위 35.71 (측정 가중치 0.70). 완결된 사업성 점수가 아니다.',
    businessDivision: 'LIVING_SOLUTION',
    megaTrends: [{ code: 'SMART_HOME', name: '스마트홈·자동화' }],
    relationType: null,
    keywords: ['robot_vacuum', '로봇팔', '기계팔', '로봇암'],
    overallScore: 35.71,
    coverage: 0.7,
    scoreStatus: 'PARTIAL',
    bookmarked: false,
    commentCount: 0,
    analyzedAt: '2026-09-15T14:54:39.358296Z',
  },
  {
    id: 49,
    title: 'Inciardi 소액 아트 자판기',
    summary: '검증된 축 점수는 아직 없으며, 발굴 후보로만 보존한다.',
    businessDivision: 'LIVING_SOLUTION',
    megaTrends: [],
    relationType: null,
    keywords: ['not_comparable'],
    overallScore: null,
    coverage: null,
    scoreStatus: 'PENDING',
    bookmarked: false,
    commentCount: 0,
    analyzedAt: '2026-09-15T14:54:39.358296Z',
  },
];

export const MOCK_USER: User = {
  id: 1,
  lgUserId: 'palgam@gmail.com',
  name: '박도현',
  businessDivision: 'LIVING_SOLUTION',
};

const MOCK_ACCESS_TOKEN = 'mock-access-token';
const MOCK_REFRESH_TOKEN = 'mock-refresh-token';

const CUMULATIVE_TREND_WEEKLY_ITEMS: CumulativeTrendResponse['data']['items'] =
  [
    {
      period: '8월 1째주',
      categories: [
        { businessDivision: 'KITCHEN_SOLUTION', count: 12 },
        { businessDivision: 'LIVING_SOLUTION', count: 8 },
        { businessDivision: 'BUILTIN_COOKING', count: 5 },
        { businessDivision: 'COMPONENT_SOLUTION', count: 6 },
      ],
    },
    {
      period: '8월 2째주',
      categories: [
        { businessDivision: 'KITCHEN_SOLUTION', count: 15 },
        { businessDivision: 'LIVING_SOLUTION', count: 14 },
        { businessDivision: 'BUILTIN_COOKING', count: 6 },
        { businessDivision: 'COMPONENT_SOLUTION', count: 7 },
      ],
    },
    {
      period: '8월 3째주',
      categories: [
        { businessDivision: 'KITCHEN_SOLUTION', count: 9 },
        { businessDivision: 'LIVING_SOLUTION', count: 10 },
        { businessDivision: 'BUILTIN_COOKING', count: 9 },
        { businessDivision: 'COMPONENT_SOLUTION', count: 11 },
      ],
    },
    {
      period: '8월 4째주',
      categories: [
        { businessDivision: 'KITCHEN_SOLUTION', count: 8 },
        { businessDivision: 'LIVING_SOLUTION', count: 16 },
        { businessDivision: 'BUILTIN_COOKING', count: 7 },
        { businessDivision: 'COMPONENT_SOLUTION', count: 10 },
      ],
    },
  ];

// 일간은 오늘을 포함한 최근 7일치를 매 요청 시점 기준으로 계산해 돌려준다
type CumulativeTrendCategories =
  CumulativeTrendResponse['data']['items'][number]['categories'];

const CUMULATIVE_TREND_DAILY_CATEGORY_COUNTS: CumulativeTrendCategories[] = [
  [
    { businessDivision: 'KITCHEN_SOLUTION', count: 4 },
    { businessDivision: 'LIVING_SOLUTION', count: 3 },
    { businessDivision: 'BUILTIN_COOKING', count: 2 },
    { businessDivision: 'COMPONENT_SOLUTION', count: 1 },
  ],
  [
    { businessDivision: 'KITCHEN_SOLUTION', count: 6 },
    { businessDivision: 'LIVING_SOLUTION', count: 2 },
    { businessDivision: 'BUILTIN_COOKING', count: 3 },
    { businessDivision: 'COMPONENT_SOLUTION', count: 5 },
  ],
  [
    { businessDivision: 'KITCHEN_SOLUTION', count: 3 },
    { businessDivision: 'LIVING_SOLUTION', count: 5 },
    { businessDivision: 'BUILTIN_COOKING', count: 4 },
    { businessDivision: 'COMPONENT_SOLUTION', count: 2 },
  ],
  [
    { businessDivision: 'KITCHEN_SOLUTION', count: 7 },
    { businessDivision: 'LIVING_SOLUTION', count: 4 },
    { businessDivision: 'BUILTIN_COOKING', count: 6 },
    { businessDivision: 'COMPONENT_SOLUTION', count: 3 },
  ],
  [
    { businessDivision: 'KITCHEN_SOLUTION', count: 5 },
    { businessDivision: 'LIVING_SOLUTION', count: 6 },
    { businessDivision: 'BUILTIN_COOKING', count: 3 },
    { businessDivision: 'COMPONENT_SOLUTION', count: 4 },
  ],
  [
    { businessDivision: 'KITCHEN_SOLUTION', count: 2 },
    { businessDivision: 'LIVING_SOLUTION', count: 7 },
    { businessDivision: 'BUILTIN_COOKING', count: 5 },
    { businessDivision: 'COMPONENT_SOLUTION', count: 6 },
  ],
  [
    { businessDivision: 'KITCHEN_SOLUTION', count: 8 },
    { businessDivision: 'LIVING_SOLUTION', count: 3 },
    { businessDivision: 'BUILTIN_COOKING', count: 4 },
    { businessDivision: 'COMPONENT_SOLUTION', count: 2 },
  ],
];

function getRecentDailyItems(): CumulativeTrendResponse['data']['items'] {
  const days = CUMULATIVE_TREND_DAILY_CATEGORY_COUNTS.length;
  const today = new Date();
  return CUMULATIVE_TREND_DAILY_CATEGORY_COUNTS.map((categories, index) => {
    const offset = days - 1 - index;
    const date = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() - offset
    );
    return {
      period: `${date.getMonth() + 1}월 ${date.getDate()}일`,
      categories,
    };
  });
}

// 백엔드가 준 최근 본 목록 조회 응답 예시 — businessDivision 포함, relationType은 없다
export const MOCK_RECENT_VIEW_ITEMS: RecentViewListResponse['data'] = [
  {
    blockId: 101,
    title: '1인 가구 소형 식기세척기 반복 검색 및 구매 전환',
    businessDivision: 'COMPONENT_SOLUTION',
    overallScore: 82,
    keywords: ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'],
    isBookmarked: false,
    viewedAt: '2026-08-27',
  },
  {
    blockId: 102,
    title: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70000',
    businessDivision: 'KITCHEN_SOLUTION',
    overallScore: 91,
    keywords: ['로봇청소기', '로봇팔', 'Saros Z70'],
    isBookmarked: true,
    viewedAt: '2026-08-26',
  },
  {
    blockId: 103,
    title: '와인셀러 온습도 원격 모니터링 구독 서비스',
    businessDivision: 'BUILTIN_COOKING',
    overallScore: 76,
    keywords: ['와인셀러', '원격 모니터링', '구독형 가전'],
    isBookmarked: false,
    viewedAt: '2026-08-25',
  },
  {
    blockId: 104,
    title: '반려동물 전용 소형 공기청정기',
    businessDivision: 'LIVING_SOLUTION',
    overallScore: 88,
    keywords: ['펫가전', '소형 공기청정기'],
    isBookmarked: false,
    viewedAt: '2026-08-24',
  },
];

// 백엔드가 준 북마크 목록 조회 응답 예시를 기반으로, 카드 UI 확인을 위해 businessDivision이
// 다른 항목과 overallScore가 null(미산출)인 항목을 몇 개 더했다.
export const MOCK_BOOKMARK_ITEMS: BookmarkListResponse['data']['items'] = [
  {
    id: 101,
    title: '1인 가구 반려동물 냄새 관리 제품 반복 구매',
    businessDivision: 'LIVING_SOLUTION',
    keywords: ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'],
    overallScore: 35.71,
    assessmentNotice:
      '현재 점수는 일부 축만 측정한 조사 우선순위입니다. 완결된 사업성 점수가 아닙니다.',
  },
  {
    id: 102,
    title: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70',
    businessDivision: 'KITCHEN_SOLUTION',
    keywords: ['로봇청소기', '로봇팔', 'Saros Z70'],
    overallScore: 91,
    assessmentNotice: null,
  },
  {
    id: 103,
    title: '와인셀러 온습도 원격 모니터링 구독 서비스',
    businessDivision: 'BUILTIN_COOKING',
    keywords: ['와인셀러', '원격 모니터링', '구독형 가전'],
    overallScore: null,
    assessmentNotice:
      '현재 점수는 일부 축만 측정한 조사 우선순위입니다. 완결된 사업성 점수가 아닙니다.',
  },
  {
    id: 104,
    title: '반려동물 전용 소형 공기청정기',
    businessDivision: 'COMPONENT_SOLUTION',
    keywords: ['펫가전', '소형 공기청정기'],
    overallScore: 68,
    assessmentNotice: null,
  },
];

// 블록 목록 mock(id 45/41/42/49)과 같은 블록을 재사용한다. id 49는 relativeX/Y·overallScore가
// 전부 null(NOT_COMPARABLE)이라 "미산출·배치 불가" 케이스를 mock에서도 확인할 수 있다.
export const MOCK_POSITIONING_MAP_PREVIEW_BLOCKS: PositioningMapPreviewBlock[] =
  [
    {
      blockId: 45,
      title: 'Breville Oracle 커피 자동화',
      keywords: ['coffee', '전자동', '자동추출'],
      businessDivision: 'KITCHEN_SOLUTION',
      overallScore: 54.76,
      relativeX: 0.62,
      relativeY: 0.81,
      coordinateStatus: 'READY',
      displayOrder: 1,
    },
    {
      blockId: 41,
      title: 'Veilexor 양동이 세탁 장치',
      keywords: ['laundry', '휴대용세탁', '양동이세탁', '여행용세탁'],
      businessDivision: 'LIVING_SOLUTION',
      overallScore: 50,
      relativeX: 0.45,
      relativeY: 0.5,
      coordinateStatus: 'READY_PARTIAL_BASIS',
      displayOrder: 2,
    },
    {
      blockId: 42,
      title: 'Neakasa 흡입 스티머',
      keywords: ['garment_care', '흡입스티머', '진공스티머', '석션스티머'],
      businessDivision: 'LIVING_SOLUTION',
      overallScore: 42.86,
      relativeX: 0.3,
      relativeY: 0.68,
      coordinateStatus: 'PARTIAL',
      displayOrder: 3,
    },
    {
      blockId: 49,
      title: 'Inciardi 소액 아트 자판기',
      keywords: ['not_comparable'],
      businessDivision: 'LIVING_SOLUTION',
      overallScore: null,
      relativeX: null,
      relativeY: null,
      coordinateStatus: 'NOT_COMPARABLE',
      displayOrder: 4,
    },
  ];

// VITE_API_BASE_URL(origin)이 환경마다 달라도 항상 매칭되도록 경로만 와일드카드로 지정
export const handlers: HttpHandler[] = [
  http.post('*/auth/login', async ({ request }) => {
    const body = (await request.json()) as {
      lgUserId: string;
      password: string;
    };

    if (
      body.lgUserId !== MOCK_USER.lgUserId ||
      body.password !== TEST_PASSWORD
    ) {
      return HttpResponse.json({ success: false }, { status: 401 });
    }

    return HttpResponse.json({
      success: true,
      data: {
        accessToken: MOCK_ACCESS_TOKEN,
        refreshToken: MOCK_REFRESH_TOKEN,
        user: MOCK_USER,
      },
    });
  }),

  http.post('*/auth/logout', () => HttpResponse.json({ success: true })),

  http.post('*/auth/refresh', async ({ request }) => {
    const body = (await request.json()) as { refreshToken: string };

    if (body.refreshToken !== MOCK_REFRESH_TOKEN) {
      return HttpResponse.json({ success: false }, { status: 401 });
    }

    return HttpResponse.json({
      success: true,
      data: {
        accessToken: MOCK_ACCESS_TOKEN,
      },
    });
  }),

  http.get('*/dashboard/summary', async () => {
    // WeeklySummary 스켈레톤 확인용 인위적 지연
    await delaySeconds(2);

    return HttpResponse.json({
      success: true,
      data: {
        // 성(이름 첫 글자)을 뗀 이름만 화면에 노출한다
        userName: MOCK_USER.name.slice(1),
        newSeedCountSinceLastVisit: 6,
        weeklyTrendSummary:
          '이번 주에는 소형·개인화 가전 관련 신호가 크게 증가했습니다. 특히 신발관리, 소형 식기세척, 반려동물 위생 영역에서 신규 Signal이 다수 포착되었습니다. 리빙솔루션사업부와 연결되는 고득점 Signal 8개가 새롭게 등장했습니다.',
        newSignalCount: { count: 32, weekOverWeekChange: 2 },
        risingSignalCount: { count: 32, weekOverWeekChange: 2 },
        highScoreSignalCount: { count: 32, weekOverWeekChange: -1 },
        scoreDistribution: [
          { tier: 1, count: 30 },
          { tier: 2, count: 30 },
          { tier: 3, count: 30 },
          { tier: 4, count: 30 },
          { tier: 5, count: 30 },
        ],
      },
    });
  }),

  http.get('*/dashboard/top-signals', async ({ request }) => {
    // SeedWatchList 스켈레톤 확인용 인위적 지연
    await delaySeconds(2);

    const businessScope = new URL(request.url).searchParams.get(
      'businessScope'
    );

    if (businessScope === 'ALL') {
      return HttpResponse.json({
        success: true,
        data: {
          items: [
            {
              rank: 1,
              id: 201,
              title: '1인 가구 소형 식기세척기',
              businessDivision: 'LIVING_SOLUTION',
              overallScore: 94,
              scoreChange: 3,
            },
            {
              rank: 2,
              id: 202,
              title: '신발 전용 관리 가전',
              businessDivision: 'KITCHEN_SOLUTION',
              overallScore: 89,
              scoreChange: -1,
            },
            {
              rank: 3,
              id: 203,
              title: '반려동물 털 전용 캡슐 청소기',
              businessDivision: 'BUILTIN_COOKING',
              overallScore: 85,
              scoreChange: 1,
            },
            {
              rank: 4,
              id: 204,
              title: '휴대용 소형 공기청정기',
              businessDivision: 'COMPONENT_SOLUTION',
              overallScore: 68,
              scoreChange: 0,
            },
          ],
        },
      });
    }

    return HttpResponse.json({
      success: true,
      data: {
        items: [
          {
            rank: 1,
            id: 101,
            title: '반려동물 털 전용 캡슐 청소기',
            businessDivision: 'KITCHEN_SOLUTION',
            overallScore: 96,
            scoreChange: 2,
          },
          {
            rank: 2,
            id: 102,
            title: '반려동물 털 전용 캡슐 청소기',
            businessDivision: 'KITCHEN_SOLUTION',
            overallScore: 93,
            scoreChange: 2,
          },
          {
            rank: 3,
            id: 103,
            title: '반려동물 털 전용 캡슐 청소기',
            businessDivision: 'KITCHEN_SOLUTION',
            overallScore: 72,
            scoreChange: 2,
          },
          {
            rank: 4,
            id: 104,
            title: '반려동물 털 전용 캡슐 청소기',
            businessDivision: 'KITCHEN_SOLUTION',
            overallScore: 61,
            scoreChange: 2,
          },
        ],
      },
    });
  }),

  http.get('*/dashboard/rankings', async () => {
    await delaySeconds(2);

    return HttpResponse.json({
      success: true,
      data: {
        items: [
          { rank: 1, name: '반려동물', count: 88 },
          { rank: 2, name: '신발관리', count: 79 },
          { rank: 3, name: '소형가전', count: 70 },
          { rank: 4, name: '위생', count: 61 },
          { rank: 5, name: '제습', count: 52 },
          { rank: 6, name: '1인가구', count: 43 },
          { rank: 7, name: '친환경', count: 34 },
          { rank: 8, name: '홈오피스', count: 25 },
        ],
      },
    });
  }),

  http.get('*/dashboard/trends', async ({ request }) => {
    // CumulativeTrend 스켈레톤 확인용 인위적 지연
    await delaySeconds(2);

    const period = new URL(request.url).searchParams.get('period');
    const items =
      period === 'DAILY'
        ? getRecentDailyItems()
        : CUMULATIVE_TREND_WEEKLY_ITEMS;

    return HttpResponse.json({ success: true, data: { items } });
  }),

  http.patch('*/users/me/department', async ({ request }) => {
    const body = (await request.json()) as {
      businessDivision: BusinessDivision;
    };

    return HttpResponse.json({
      success: true,
      data: { businessDivision: body.businessDivision },
    });
  }),

  http.get('*/users/me/recent-signals', () =>
    HttpResponse.json<RecentViewListResponse>({
      success: true,
      data: MOCK_RECENT_VIEW_ITEMS,
    })
  ),

  http.get('*/blocks', () =>
    HttpResponse.json<BlockListResponse>({
      success: true,
      data: {
        items: MOCK_BLOCK_LIST_ITEMS,
        totalCount: 5,
        page: 0,
        size: 20,
        assessmentNotice:
          '현재 점수는 일부 축만 측정한 조사 우선순위입니다. 완결된 사업성 점수가 아닙니다.',
      },
    })
  ),

  // 검색어(keyword) 필터링은 이후 범위 — 목데이터는 항상 전체를 반환한다
  http.get('*/bookmarks', () =>
    HttpResponse.json<BookmarkListResponse>({
      success: true,
      data: {
        items: MOCK_BOOKMARK_ITEMS,
        totalCount: 2938,
      },
    })
  ),

  http.get('*/megatrend', () =>
    HttpResponse.json<MegatrendListResponse>({
      success: true,
      data: [
        { id: 1, name: '1인 가구' },
        { id: 2, name: '펫' },
        { id: 3, name: '건강·웰니스' },
        { id: 4, name: '시니어·에이징' },
        { id: 5, name: '소형 주거·공간 효율' },
        { id: 6, name: '친환경·지속가능성' },
        { id: 7, name: '스마트홈·자동화' },
        { id: 8, name: '프리미엄 케어' },
      ],
    })
  ),

  http.get('*/comments', () =>
    HttpResponse.json({
      success: true,
      data: [
        {
          id: 1,
          blockId: 101,
          blockTitle: '블록 제목1',
          authorName: '이름1',
          content: '내용내용내용내용내용내용내용내용내용',
          createdAt: '2026-08-27',
          isDeletable: false,
        },
        {
          id: 2,
          blockId: 102,
          blockTitle: '블록 제목2',
          authorName: '이름1',
          content: '내용내용내용내용내용내용내용내용내용',
          createdAt: '2026-08-27',
          isDeletable: true,
        },
      ],
    } satisfies CommentListResponse)
  ),

  http.post('*/comments', () =>
    HttpResponse.json({
      success: true,
      data: { id: 13 },
    } satisfies CreateCommentResponse)
  ),

  http.delete('*/comments/:commentId', () =>
    HttpResponse.json({ success: true } satisfies DeleteCommentResponse)
  ),

  // ponytail: 요청받은 blockId와 무관하게 항상 같은 예시 상세를 반환한다 — 예시가 하나뿐이라 매핑할 데이터가 없다
  http.get('*/blocks/:blockId', async () => {
    // InformationRightSidebar 스켈레톤 확인용 인위적 지연
    await delaySeconds(2);

    const { comments: _comments, ...blockDetail } = SEED_POOL_MOCK_BLOCK_DETAIL;
    return HttpResponse.json({
      success: true,
      data: blockDetail,
    } satisfies BlockDetailResponse);
  }),

  http.post('*/blocks/:blockId/bookmark', () =>
    HttpResponse.json({ success: true } satisfies CreateBlockBookmarkResponse)
  ),

  http.delete('*/blocks/:blockId/bookmark', () =>
    HttpResponse.json({ success: true } satisfies DeleteBlockBookmarkResponse)
  ),

  http.post('*/positioning-maps/preview', async ({ request }) => {
    const body = (await request.json()) as PositioningMapPreviewRequest;
    const blocks = MOCK_POSITIONING_MAP_PREVIEW_BLOCKS.filter((block) =>
      body.blockIds.includes(block.blockId)
    );

    return HttpResponse.json<PositioningMapPreviewResponse>({
      success: true,
      data: {
        blocks,
        formulaVersion: '3c-v1',
        placeableCount: blocks.filter(
          (block) => block.relativeX != null && block.relativeY != null
        ).length,
      },
    });
  }),

  http.post('*/positioning-maps', async ({ request }) => {
    const body = (await request.json()) as PositioningMapCreateRequest;
    const now = new Date().toISOString();
    // 실제 POST는 좌표 없는 블록이 섞이면 거부하므로, 저장 스냅샷도 좌표가 있는 블록만 남긴다
    const savedBlocks = MOCK_POSITIONING_MAP_PREVIEW_BLOCKS.filter(
      (
        block
      ): block is typeof block & {
        overallScore: number;
        relativeX: number;
        relativeY: number;
      } =>
        body.blockIds.includes(block.blockId) &&
        block.overallScore != null &&
        block.relativeX != null &&
        block.relativeY != null
    );
    const divisionCounts: Record<BusinessDivision, number> = {
      LIVING_SOLUTION: 0,
      KITCHEN_SOLUTION: 0,
      BUILTIN_COOKING: 0,
      COMPONENT_SOLUTION: 0,
    };
    savedBlocks.forEach((block) => {
      divisionCounts[block.businessDivision] += 1;
    });
    const map: PositioningMapSummary = {
      // 실제로는 서버가 채번한다 — 목에서는 저장할 때마다 다른 id를 주기 위해 시각을 쓴다
      id: Date.now(),
      name: body.name ?? '이름 없는 맵',
      blockCount: body.blockIds.length,
      divisionCounts,
      createdAt: now,
      updatedAt: now,
    };
    mockPositioningMaps = [map, ...mockPositioningMaps];
    mockPositioningMapBlocks.set(
      map.id,
      savedBlocks.map(
        ({
          coordinateStatus: _coordinateStatus,
          ...block
        }): PositioningMapSavedBlock => block
      )
    );

    return HttpResponse.json<PositioningMapCreateResponse>({
      success: true,
      data: map,
    });
  }),

  http.get('*/positioning-maps', () =>
    HttpResponse.json<PositioningMapListResponse>({
      success: true,
      // 실제 API처럼 updatedAt 내림차순으로 돌려준다
      data: {
        maps: [...mockPositioningMaps].sort((a, b) =>
          b.updatedAt.localeCompare(a.updatedAt)
        ),
      },
    })
  ),

  http.get('*/positioning-maps/:mapId', ({ params }) => {
    const mapId = Number(params.mapId);
    const map = mockPositioningMaps.find((item) => item.id === mapId);
    if (!map) {
      return HttpResponse.json(
        {
          success: false,
          error: { code: 'NOT_FOUND', message: '맵을 찾을 수 없습니다' },
        },
        { status: 404 }
      );
    }

    return HttpResponse.json<PositioningMapDetailResponse>({
      success: true,
      data: {
        id: map.id,
        name: map.name,
        blocks: mockPositioningMapBlocks.get(map.id) ?? [],
        formulaVersion: '3c-v1',
        createdAt: map.createdAt,
        updatedAt: map.updatedAt,
      },
    });
  }),

  http.patch('*/positioning-maps/:mapId', async ({ params, request }) => {
    const mapId = Number(params.mapId);
    const map = mockPositioningMaps.find((item) => item.id === mapId);
    if (!map) {
      return HttpResponse.json(
        {
          success: false,
          error: { code: 'NOT_FOUND', message: '맵을 찾을 수 없습니다' },
        },
        { status: 404 }
      );
    }
    const body = (await request.json()) as PositioningMapRenameRequest;
    map.name = body.name;
    map.updatedAt = new Date().toISOString();

    return HttpResponse.json<PositioningMapRenameResponse>({
      success: true,
      data: { id: map.id, name: map.name, updatedAt: map.updatedAt },
    });
  }),

  http.delete('*/positioning-maps/:mapId', ({ params }) => {
    const mapId = Number(params.mapId);
    if (!mockPositioningMaps.some((item) => item.id === mapId)) {
      return HttpResponse.json(
        {
          success: false,
          error: { code: 'NOT_FOUND', message: '맵을 찾을 수 없습니다' },
        },
        { status: 404 }
      );
    }
    mockPositioningMaps = mockPositioningMaps.filter(
      (item) => item.id !== mapId
    );
    mockPositioningMapBlocks.delete(mapId);

    return HttpResponse.json<DeletePositioningMapResponse>({ success: true });
  }),

  http.get('*/dashboard/channel-category-heatmap', async () => {
    // CategoryHeatmap 스켈레톤 확인용 인위적 지연
    await delaySeconds(2);

    return HttpResponse.json({
      success: true,
      data: {
        rows: [
          {
            megaTrend: 'Care',
            cells: [
              { channel: '와디즈', count: 12 },
              { channel: '와디즈', count: 24 },
              { channel: '와디즈', count: 31 },
              { channel: '와디즈', count: 19 },
              { channel: '와디즈', count: 8 },
              { channel: '와디즈', count: 45 },
            ],
            rowTotal: 139,
          },
          {
            megaTrend: 'Pet',
            cells: [
              { channel: '와디즈', count: 18 },
              { channel: '와디즈', count: 9 },
              { channel: '와디즈', count: 28 },
              { channel: '와디즈', count: 40 },
              { channel: '와디즈', count: 16 },
              { channel: '와디즈', count: 30 },
            ],
            rowTotal: 141,
          },
          {
            megaTrend: 'Compact',
            cells: [
              { channel: '와디즈', count: 27 },
              { channel: '와디즈', count: 20 },
              { channel: '와디즈', count: 11 },
              { channel: '와디즈', count: 25 },
              { channel: '와디즈', count: 14 },
              { channel: '와디즈', count: 5 },
            ],
            rowTotal: 102,
          },
          {
            megaTrend: 'Energy',
            cells: [
              { channel: '와디즈', count: 38 },
              { channel: '와디즈', count: 26 },
              { channel: '와디즈', count: 17 },
              { channel: '와디즈', count: 6 },
              { channel: '와디즈', count: 29 },
              { channel: '와디즈', count: 15 },
            ],
            rowTotal: 131,
          },
          {
            megaTrend: 'Wellness',
            cells: [
              { channel: '와디즈', count: 7 },
              { channel: '와디즈', count: 13 },
              { channel: '와디즈', count: 23 },
              { channel: '와디즈', count: 21 },
              { channel: '와디즈', count: 10 },
              { channel: '와디즈', count: 42 },
            ],
            rowTotal: 116,
          },
        ],
        columnTotals: [
          { channel: '와디즈', total: 102 },
          { channel: '와디즈', total: 92 },
          { channel: '와디즈', total: 110 },
          { channel: '와디즈', total: 111 },
          { channel: '와디즈', total: 77 },
          { channel: '와디즈', total: 137 },
        ],
      },
    } satisfies ChannelCategoryHeatmapResponse);
  }),
];
