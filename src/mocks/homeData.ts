import type {
  CategoryHeatmapProps,
  HeatmapCell,
} from '@/widgets/home/CategoryHeatmap';
import type { CumulativeTrendDataPoint } from '@/widgets/home/CumulativeTrend';
import type { SeedWatchListItem } from '@/widgets/home/SeedWatchList';
import type { TopRankingItem } from '@/widgets/home/TopRanking';

// 목 데이터 — 홈 API 계약 확정 전까지 사용

export const HOME_GREETING_MOCK = {
  userName: '은우',
  newSeedCount: 6,
  lastVisitDate: '2026-08-29',
};

export const HOME_WEEKLY_SUMMARY_MOCK = {
  weeklyInsightProps: {
    title: '이번 주 동향',
    description:
      '이번 주에는 소형·개인화 가전 관련 신호가 크게 증가했습니다. 특히 신발관리, 소형 식기세척, 반려동물 위생 영역에서 신규 Signal이 다수 포착되었습니다. 리빙솔루션사업부와 연결되는 고득점 Signal 8개가 새롭게 등장했습니다.',
  },
  newSignalProps: {
    value: 32,
    rankChangeDirection: 'up' as const,
    rankChangeCount: 2,
  },
  risingSignalProps: {
    value: 32,
    rankChangeDirection: 'up' as const,
    rankChangeCount: 2,
  },
  highScoreSignalProps: {
    value: 32,
    rankChangeDirection: 'down' as const,
    rankChangeCount: 1,
  },
  trendScoreDistributionProps: {
    counts: [30, 30, 30, 30, 30] as [number, number, number, number, number],
  },
};

export const HOME_SEED_WATCHLIST_MOCK: SeedWatchListItem[] = [
  {
    rank: 1,
    title: '반려동물 털 전용 캡슐 청소기',
    property: '미래사업',
    score: 96,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 2,
    title: '반려동물 털 전용 캡슐 청소기',
    property: '안정사업',
    score: 93,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 3,
    title: '반려동물 털 전용 캡슐 청소기',
    property: '미래사업',
    score: 72,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 4,
    title: '반려동물 털 전용 캡슐 청소기',
    property: '안정사업',
    score: 61,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
];

const TOP_RANKING_PRODUCT_ITEMS: TopRankingItem[] = [
  { id: 'dryer', label: '건조기', value: 20, maxValue: 32 },
  { id: 'styler', label: '스타일러', value: 20, maxValue: 32 },
  { id: 'dishwasher', label: '식기세척기', value: 20, maxValue: 32 },
  { id: 'fridge', label: '냉장고', value: 20, maxValue: 32 },
  { id: 'robot-cleaner', label: '로봇청소기', value: 20, maxValue: 32 },
  { id: 'plant-grower', label: '식물재배기', value: 20, maxValue: 32 },
  { id: 'food-waste', label: '음식물처리기', value: 20, maxValue: 32 },
  { id: 'air-purifier', label: '공기청정기', value: 20, maxValue: 32 },
];

const TOP_RANKING_KEYWORD_ITEMS: TopRankingItem[] = [
  { id: 'pet', label: '반려동물', value: 28, maxValue: 32 },
  { id: 'shoe-care', label: '신발관리', value: 24, maxValue: 32 },
  { id: 'compact', label: '소형가전', value: 21, maxValue: 32 },
  { id: 'hygiene', label: '위생', value: 18, maxValue: 32 },
  { id: 'dehumidify', label: '제습', value: 15, maxValue: 32 },
];

export const HOME_TOP_RANKING_MOCK = {
  leftTabLabel: '주요 제품',
  rightTabLabel: '주요 키워드',
  leftItems: TOP_RANKING_PRODUCT_ITEMS,
  rightItems: TOP_RANKING_KEYWORD_ITEMS,
};

export const HOME_CUMULATIVE_TREND_MOCK: CumulativeTrendDataPoint[] = [
  {
    label: '8월 1주',
    values: { 미래사업: 30, 혁신사업: 15, 안정사업: 10, 확장사업: 22 },
  },
  {
    label: '8월 2주',
    values: { 미래사업: 42, 혁신사업: 20, 안정사업: 28, 확장사업: 12 },
  },
  {
    label: '8월 3주',
    values: { 미래사업: 25, 혁신사업: 35, 안정사업: 20, 확장사업: 30 },
  },
  {
    label: '8월 4주',
    values: { 미래사업: 55, 혁신사업: 18, 안정사업: 40, 확장사업: 15 },
  },
];

function cell(level: HeatmapCell['level'], number: number): HeatmapCell {
  return { level, number };
}

export const HOME_CATEGORY_HEATMAP_MOCK = {
  channels: ['와디즈', '와디즈', '와디즈', '와디즈', '와디즈', '와디즈'],
  categories: ['Care', 'Pet', 'Compact', 'Energy', 'Wellness'],
  cells: [
    [
      cell(1, 12),
      cell(2, 24),
      cell(3, 31),
      cell(2, 19),
      cell(1, 8),
      cell(4, 45),
    ],
    [
      cell(2, 18),
      cell(1, 9),
      cell(3, 28),
      cell(4, 40),
      cell(2, 16),
      cell(3, 30),
    ],
    [
      cell(3, 27),
      cell(2, 20),
      cell(1, 11),
      cell(3, 25),
      cell(2, 14),
      cell(1, 5),
    ],
    [
      cell(4, 38),
      cell(3, 26),
      cell(2, 17),
      cell(1, 6),
      cell(3, 29),
      cell(2, 15),
    ],
    [
      cell(1, 7),
      cell(2, 13),
      cell(3, 23),
      cell(2, 21),
      cell(1, 10),
      cell(4, 42),
    ],
  ],
} satisfies CategoryHeatmapProps;
