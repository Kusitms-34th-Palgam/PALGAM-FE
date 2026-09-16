import { useState } from 'react';
import {
  CumulativeTrend,
  type CumulativeTrendDataPoint,
} from '@/widgets/home/CumulativeTrend';

const DATA: CumulativeTrendDataPoint[] = [
  {
    label: '8월 1째주',
    values: { FUTURE: 12, INNOVATION: 8, STABLE: 10, EXPANSION: 9 },
  },
  {
    label: '8월 2째주',
    values: { FUTURE: 20, INNOVATION: 6, STABLE: 16, EXPANSION: 7 },
  },
  {
    label: '8월 3째주',
    values: { FUTURE: 14, INNOVATION: 11, STABLE: 13, EXPANSION: 18 },
  },
  {
    label: '8월 4째주',
    values: { FUTURE: 11, INNOVATION: 9, STABLE: 22, EXPANSION: 12 },
  },
];

export function CumulativeTrendShowcase() {
  const [periodUnit, setPeriodUnit] = useState('주간');

  return (
    <CumulativeTrend
      data={DATA}
      periodUnit={periodUnit}
      onPeriodUnitChange={setPeriodUnit}
    />
  );
}
