import { useState } from 'react';
import {
  CumulativeTrend,
  type CumulativeTrendDataPoint,
} from '@/widgets/home/CumulativeTrend';

const DATA: CumulativeTrendDataPoint[] = [
  {
    label: '8월 1째주',
    values: { 미래사업: 12, 혁신사업: 8, 안정사업: 10, 확장사업: 9 },
  },
  {
    label: '8월 2째주',
    values: { 미래사업: 20, 혁신사업: 6, 안정사업: 16, 확장사업: 7 },
  },
  {
    label: '8월 3째주',
    values: { 미래사업: 14, 혁신사업: 11, 안정사업: 13, 확장사업: 18 },
  },
  {
    label: '8월 4째주',
    values: { 미래사업: 11, 혁신사업: 9, 안정사업: 22, 확장사업: 12 },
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
