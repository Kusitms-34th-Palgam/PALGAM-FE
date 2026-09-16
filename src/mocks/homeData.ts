import type {
  CategoryHeatmapProps,
  HeatmapCell,
} from '@/widgets/home/CategoryHeatmap';
import type { CumulativeTrendDataPoint } from '@/widgets/home/CumulativeTrend';

// 목 데이터 — 홈 API 계약 확정 전까지 사용

export const HOME_CUMULATIVE_TREND_MOCK: CumulativeTrendDataPoint[] = [
  {
    label: '8월 1주',
    values: { FUTURE: 30, INNOVATION: 15, STABLE: 10, EXPANSION: 22 },
  },
  {
    label: '8월 2주',
    values: { FUTURE: 42, INNOVATION: 20, STABLE: 28, EXPANSION: 12 },
  },
  {
    label: '8월 3주',
    values: { FUTURE: 25, INNOVATION: 35, STABLE: 20, EXPANSION: 30 },
  },
  {
    label: '8월 4주',
    values: { FUTURE: 55, INNOVATION: 18, STABLE: 40, EXPANSION: 15 },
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
