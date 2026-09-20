import { useId, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { MenuTrigger } from '@/components/MenuTrigger';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import {
  BUSINESS_DIVISION_ORDER,
  BUSINESS_DIVISION_STYLE,
} from '@/constants/businessDivisionStyle';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
import { useCumulativeTrend } from '@/hooks/queries/dashboard/useCumulativeTrend';
import type { CumulativeTrendPeriod } from '@/types/dashboard/cumulativeTrend';
import type { BusinessDivision } from '@/types/businessDivision';
import { cn } from '@/utils/cn';
import { toCumulativeTrendDataPoints } from '@/widgets/home/helpers';
import { CumulativeTrendSkeleton } from '@/widgets/home/skeleton/CumulativeTrendSkeleton';

export type CumulativeTrendDataPoint = {
  label: string;
  values: Record<BusinessDivision, number>;
};

export type CumulativeTrendProps = {
  className?: string;
};

type BusinessFilter = '전체 사업' | BusinessDivision;

type PeriodUnit = '일간' | '주간';

const PERIOD_UNIT_ITEMS: { label: PeriodUnit }[] = [
  { label: '일간' },
  { label: '주간' },
];

const PERIOD_UNIT_TO_QUERY_PARAM: Record<PeriodUnit, CumulativeTrendPeriod> = {
  일간: 'DAILY',
  주간: 'WEEKLY',
};

const GRID_LINE_TOP_CLASSES = [
  'top-0',
  'top-[82px]',
  'top-[164px]',
  'top-[246px]',
];

const DIVISION_CHART_COLOR: Record<
  BusinessDivision,
  { stroke: string; areaFrom: string }
> = {
  KITCHEN_SOLUTION: {
    stroke: 'var(--color-foreground-pink)',
    areaFrom: 'var(--color-background-pink-lighter)',
  },
  LIVING_SOLUTION: {
    stroke: 'var(--color-foreground-green)',
    areaFrom: 'var(--color-background-green-lighter)',
  },
  BUILTIN_COOKING: {
    stroke: 'var(--color-foreground-yellow)',
    areaFrom: 'var(--color-background-yellow-lighter)',
  },
  COMPONENT_SOLUTION: {
    stroke: 'var(--color-foreground-blue)',
    areaFrom: 'var(--color-background-blue-lighter)',
  },
};

const CHART_WIDTH = 792;
const CHART_HEIGHT = 246;
const MARGIN_X = 24;
const MARGIN_TOP = 8;
const RISE_TRANSITION = {
  duration: HOME_REVEAL_DURATION,
  ease: 'easeOut',
} as const;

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

export function CumulativeTrend({ className }: CumulativeTrendProps) {
  const gradientIdPrefix = useId();
  const reduceMotion = useReducedMotion();
  const [periodUnit, setPeriodUnit] = useState<PeriodUnit>('주간');
  const [businessFilter, setBusinessFilter] =
    useState<BusinessFilter>('전체 사업');

  const { data: response, isPending } = useCumulativeTrend({
    period: PERIOD_UNIT_TO_QUERY_PARAM[periodUnit],
  });

  const visibleDivisions: BusinessDivision[] =
    businessFilter === '전체 사업' ? BUSINESS_DIVISION_ORDER : [businessFilter];

  function handlePeriodUnitSelect(label: string) {
    if (label === '일간' || label === '주간') setPeriodUnit(label);
  }

  const businessItems = [
    { label: '전체 사업' as const },
    ...BUSINESS_DIVISION_ORDER.map((businessDivision) => ({
      label: BUSINESS_DIVISION_LABELS[businessDivision],
      indicatorClassName: BUSINESS_DIVISION_STYLE[businessDivision].base,
    })),
  ];

  const businessFilterLabel =
    businessFilter === '전체 사업'
      ? businessFilter
      : BUSINESS_DIVISION_LABELS[businessFilter];

  function handleBusinessFilterSelect(label: string) {
    if (label === '전체 사업') {
      setBusinessFilter(label);
      return;
    }
    const businessDivision = BUSINESS_DIVISION_ORDER.find(
      (candidate) => BUSINESS_DIVISION_LABELS[candidate] === label
    );
    if (businessDivision) setBusinessFilter(businessDivision);
  }

  if (isPending) return <CumulativeTrendSkeleton className={className} />;

  const data = toCumulativeTrendDataPoints(response?.items ?? []);

  const maxValue = Math.max(
    1,
    ...data.flatMap((point) =>
      visibleDivisions.map((businessDivision) => point.values[businessDivision])
    )
  );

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
            onSelect={handlePeriodUnitSelect}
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
              {visibleDivisions.map((businessDivision) => (
                <linearGradient
                  key={businessDivision}
                  id={`${gradientIdPrefix}-${businessDivision}`}
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="1"
                >
                  <stop
                    offset="0%"
                    stopColor={DIVISION_CHART_COLOR[businessDivision].areaFrom}
                    stopOpacity={0.6}
                  />
                  <stop
                    offset="100%"
                    stopColor={DIVISION_CHART_COLOR[businessDivision].areaFrom}
                    stopOpacity={0}
                  />
                </linearGradient>
              ))}
            </defs>
            {visibleDivisions.map((businessDivision) => {
              const points = data.map((point, index) => ({
                x: getPointX(index, data.length),
                y: getPointY(point.values[businessDivision], maxValue),
              }));
              // 마운트 시 모든 점이 y값 0(바닥)에서 출발해 실제 값으로 올라간다
              const flatPoints = points.map((p) => ({ ...p, y: CHART_HEIGHT }));
              return (
                <g key={businessDivision}>
                  <motion.path
                    initial={
                      reduceMotion ? false : { d: buildAreaPath(flatPoints) }
                    }
                    animate={{ d: buildAreaPath(points) }}
                    transition={RISE_TRANSITION}
                    fill={`url(#${gradientIdPrefix}-${businessDivision})`}
                    stroke="none"
                  />
                  <motion.path
                    initial={
                      reduceMotion ? false : { d: buildLinePath(flatPoints) }
                    }
                    animate={{ d: buildLinePath(points) }}
                    transition={RISE_TRANSITION}
                    fill="none"
                    stroke={DIVISION_CHART_COLOR[businessDivision].stroke}
                    strokeWidth={2}
                  />
                  {points.map((point, index) => (
                    <motion.circle
                      key={index}
                      cx={point.x}
                      initial={reduceMotion ? false : { cy: CHART_HEIGHT }}
                      animate={{ cy: point.y }}
                      transition={RISE_TRANSITION}
                      r={3}
                      fill={DIVISION_CHART_COLOR[businessDivision].stroke}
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
          {data.map((point, index) => (
            <p
              key={index}
              className="text-body-3 text-foreground-normal whitespace-nowrap"
            >
              {point.label}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
