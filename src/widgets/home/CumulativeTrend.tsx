import { useId, useState } from 'react';
import { MenuTrigger } from '@/components/MenuTrigger';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import {
  SEED_POOL_PROPERTY_ORDER,
  SEED_POOL_PROPERTY_STYLE,
} from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';

export type CumulativeTrendDataPoint = {
  label: string;
  values: Record<SeedPoolProperty, number>;
};

export type CumulativeTrendProps = {
  data: CumulativeTrendDataPoint[];
  periodUnit: string;
  onPeriodUnitChange: (unit: string) => void;
  className?: string;
};

type BusinessFilter = '전체 사업' | SeedPoolProperty;

const PERIOD_UNIT_ITEMS = [
  { label: '주간' },
  { label: '월간' },
  { label: '연간' },
];

const GRID_LINE_TOP_CLASSES = [
  'top-0',
  'top-[82px]',
  'top-[164px]',
  'top-[246px]',
];

const PROPERTY_CHART_COLOR: Record<
  SeedPoolProperty,
  { stroke: string; areaFrom: string }
> = {
  FUTURE: {
    stroke: 'var(--color-foreground-pink)',
    areaFrom: 'var(--color-background-pink-lighter)',
  },
  INNOVATION: {
    stroke: 'var(--color-foreground-green)',
    areaFrom: 'var(--color-background-green-lighter)',
  },
  STABLE: {
    stroke: 'var(--color-foreground-yellow)',
    areaFrom: 'var(--color-background-yellow-lighter)',
  },
  EXPANSION: {
    stroke: 'var(--color-foreground-blue)',
    areaFrom: 'var(--color-background-blue-lighter)',
  },
};

const CHART_WIDTH = 792;
const CHART_HEIGHT = 246;
const MARGIN_X = 24;
const MARGIN_TOP = 8;

function getPointX(index: number, count: number) {
  if (count <= 1) return CHART_WIDTH / 2;
  return MARGIN_X + (index * (CHART_WIDTH - MARGIN_X * 2)) / (count - 1);
}

function getPointY(value: number, maxValue: number) {
  return MARGIN_TOP + (1 - value / maxValue) * (CHART_HEIGHT - MARGIN_TOP);
}

function buildLinePath(points: { x: number; y: number }[]) {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x},${p.y}`).join(' ');
}

function buildAreaPath(points: { x: number; y: number }[]) {
  if (points.length === 0) return ''; // data가 빈 배열이면 first/last가 없어 접근 시 크래시하므로 가드
  const first = points[0];
  const last = points[points.length - 1];
  return `${buildLinePath(points)} L${last.x},${CHART_HEIGHT} L${first.x},${CHART_HEIGHT} Z`;
}

// 오른쪽(마지막 포인트)이 현재, 왼쪽으로 갈수록 과거 — 월간/연간은 실제 달력 기준으로 자동 계산한다.
function getAxisLabels(periodUnit: string, data: CumulativeTrendDataPoint[]) {
  if (periodUnit === '월간') {
    const now = new Date();
    return data.map((_, index) => {
      const offset = data.length - 1 - index;
      const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
      return `${date.getMonth() + 1}월`;
    });
  }
  if (periodUnit === '연간') {
    const currentYear = new Date().getFullYear();
    return data.map(
      (_, index) => `${currentYear - (data.length - 1 - index)}년`
    );
  }
  return data.map((point) => point.label);
}

export function CumulativeTrend({
  data,
  periodUnit,
  onPeriodUnitChange,
  className,
}: CumulativeTrendProps) {
  const gradientIdPrefix = useId();
  const [businessFilter, setBusinessFilter] =
    useState<BusinessFilter>('전체 사업');

  const visibleProperties: SeedPoolProperty[] =
    businessFilter === '전체 사업'
      ? SEED_POOL_PROPERTY_ORDER
      : [businessFilter];

  const maxValue = Math.max(
    1,
    ...data.flatMap((point) =>
      visibleProperties.map((property) => point.values[property])
    )
  );

  const businessItems = [
    { label: '전체 사업' as const },
    ...SEED_POOL_PROPERTY_ORDER.map((property) => ({
      label: SEED_POOL_PROPERTY_LABEL[property],
      indicatorClassName: SEED_POOL_PROPERTY_STYLE[property].base,
    })),
  ];

  const businessFilterLabel =
    businessFilter === '전체 사업'
      ? businessFilter
      : SEED_POOL_PROPERTY_LABEL[businessFilter];

  function handleBusinessFilterSelect(label: string) {
    if (label === '전체 사업') {
      setBusinessFilter(label);
      return;
    }
    const property = SEED_POOL_PROPERTY_ORDER.find(
      (candidate) => SEED_POOL_PROPERTY_LABEL[candidate] === label
    );
    if (property) setBusinessFilter(property);
  }

  return (
    <div
      className={cn(
        'bg-background-normal flex h-[424px] w-[840px] flex-col gap-10 rounded-[14px] px-6 py-5',
        className
      )}
    >
      <div className="flex w-full items-start justify-between">
        <div className="flex flex-col gap-0.5">
          <p className="text-title-1 text-foreground-normal">누적 추이</p>
          <p className="text-body-3 text-foreground-tetiary">
            최근 4주간 카테고리별 신규 급상승 시드 수
          </p>
        </div>
        <div className="flex items-center gap-[22px]">
          <MenuTrigger
            label={periodUnit}
            items={PERIOD_UNIT_ITEMS}
            onSelect={onPeriodUnitChange}
          />
          <MenuTrigger
            label={businessFilterLabel}
            items={businessItems}
            onSelect={handleBusinessFilterSelect}
          />
        </div>
      </div>
      <div className="flex w-full flex-col">
        <div className="relative h-[246px] w-full">
          {GRID_LINE_TOP_CLASSES.map((topClass) => (
            <div
              key={topClass}
              className={cn(
                'border-border-secondary absolute left-0 w-full border-t border-dashed',
                topClass
              )}
            />
          ))}
          <svg
            width={CHART_WIDTH}
            height={CHART_HEIGHT}
            viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
            className="absolute top-0 left-0"
          >
            <defs>
              {visibleProperties.map((property) => (
                <linearGradient
                  key={property}
                  id={`${gradientIdPrefix}-${property}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor={PROPERTY_CHART_COLOR[property].areaFrom}
                    stopOpacity={0.6}
                  />
                  <stop
                    offset="100%"
                    stopColor={PROPERTY_CHART_COLOR[property].areaFrom}
                    stopOpacity={0}
                  />
                </linearGradient>
              ))}
            </defs>
            {visibleProperties.map((property) => {
              const points = data.map((point, index) => ({
                x: getPointX(index, data.length),
                y: getPointY(point.values[property], maxValue),
              }));
              return (
                <g key={property}>
                  <path
                    d={buildAreaPath(points)}
                    fill={`url(#${gradientIdPrefix}-${property})`}
                    stroke="none"
                  />
                  <path
                    d={buildLinePath(points)}
                    fill="none"
                    stroke={PROPERTY_CHART_COLOR[property].stroke}
                    strokeWidth={2}
                  />
                  {points.map((point, index) => (
                    <circle
                      key={index}
                      cx={point.x}
                      cy={point.y}
                      r={3}
                      fill={PROPERTY_CHART_COLOR[property].stroke}
                      stroke="var(--color-background-normal)"
                      strokeWidth={1.5}
                    />
                  ))}
                </g>
              );
            })}
          </svg>
        </div>
        <div className="mt-3 flex w-full justify-between">
          {getAxisLabels(periodUnit, data).map((label, index) => (
            <p
              key={index}
              className="text-body-3 text-foreground-normal whitespace-nowrap"
            >
              {label}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
