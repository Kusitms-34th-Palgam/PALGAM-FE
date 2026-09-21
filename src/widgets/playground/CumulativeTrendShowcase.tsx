import type { CumulativeTrendDataPoint } from '@/widgets/home/CumulativeTrend';
import { CumulativeTrend } from '@/widgets/home/CumulativeTrend';

function makePoint(label: string, count: number): CumulativeTrendDataPoint {
  return {
    label,
    values: {
      KITCHEN_SOLUTION: count,
      LIVING_SOLUTION: count + 1,
      BUILTIN_COOKING: count + 2,
      COMPONENT_SOLUTION: count + 3,
    },
  };
}

const WEEKLY_DATA = [
  makePoint('8월 1째주', 2),
  makePoint('8월 2째주', 6),
  makePoint('8월 3째주', 4),
  makePoint('8월 4째주', 9),
];

const DAILY_DATA = [10, 11, 12, 13, 14, 15, 16].map((day, index) =>
  makePoint(`9월 ${day}일`, index + 1)
);

export function CumulativeTrendShowcase() {
  return <CumulativeTrend weeklyData={WEEKLY_DATA} dailyData={DAILY_DATA} />;
}
