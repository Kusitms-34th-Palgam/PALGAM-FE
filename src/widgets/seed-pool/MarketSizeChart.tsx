import { useId, useState } from 'react';
import type { MarketSize } from '@/types/blocks/blockDetail';
import { formatMarketSize } from './helpers';

type MarketSizeChartProps = {
  series: MarketSize[];
  /** 과거(실선)·미래(점선)를 가르는 기준 연도. 보통 실제 오늘 날짜의 연도. null이면 series 전체 범위를 채운다 */
  currentYear: number | null;
};

// Figma 시장규모 추이 카드(460×159) 좌표계 — SVG viewBox가 이 크기라 카드 폭에 맞춰 비율 그대로 늘어난다
const WIDTH = 460;
const HEIGHT = 159;
const X_MIN = 39;
const X_MAX = 421;
const Y_TOP = 47;
const Y_BOTTOM = 104;
const BASELINE_Y = 123;
const DOT_RADIUS = 3;
const TOOLTIP_HEIGHT = 25.5;

type ChartPoint = { year: number; size: MarketSize; x: number; y: number };

// 과거가 있으면 현재를 정중앙에 두려고 좌우 범위를 대칭으로 잡고, 과거가 없으면 현재를 왼쪽 끝에 둔다
function getYearDomain(
  years: number[],
  currentYear: number | null
): [number, number] {
  const first = Math.min(...years);
  const last = Math.max(...years);
  if (currentYear == null) return [first, last];
  if (first < currentYear) {
    const half = Math.max(currentYear - first, last - currentYear);
    return [currentYear - half, currentYear + half];
  }
  return [currentYear, Math.max(last, currentYear)];
}

function toChartPoints(
  series: MarketSize[],
  currentYear: number | null
): ChartPoint[] {
  const [domainStart, domainEnd] = getYearDomain(
    series.map((size) => size.year),
    currentYear
  );
  const values = series.map((size) => size.value);
  const minValue = Math.min(...values);
  const maxValue = Math.max(...values);

  return series.map((size) => ({
    year: size.year,
    size,
    x:
      domainEnd === domainStart
        ? X_MIN
        : X_MIN +
          ((size.year - domainStart) / (domainEnd - domainStart)) *
            (X_MAX - X_MIN),
    y:
      maxValue === minValue
        ? (Y_TOP + Y_BOTTOM) / 2
        : Y_BOTTOM -
          ((size.value - minValue) / (maxValue - minValue)) *
            (Y_BOTTOM - Y_TOP),
  }));
}

function toPath(points: ChartPoint[]): string {
  return points.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x} ${p.y}`).join(' ');
}

function toSizeText(size: MarketSize): string {
  const { prefix, amount, suffix } = formatMarketSize(size);
  return `${prefix ?? ''}${amount}${suffix ?? ''}`;
}

export function MarketSizeChart({ series, currentYear }: MarketSizeChartProps) {
  const gradientId = useId().replace(/:/g, '');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  if (series.length === 0) {
    return (
      <div className="bg-background-normal text-body-4 text-foreground-tetiary flex h-39.75 w-full items-center justify-center rounded-lg">
        시장규모 데이터가 없습니다
      </div>
    );
  }

  const points = toChartPoints(series, currentYear);

  // 현재 이하 구간은 실선, 현재부터 미래는 점선. 현재 점이 없으면 마지막 과거 점에서 이어 그린다
  const pastCount =
    currentYear == null
      ? points.length
      : points.filter((p) => p.year <= currentYear).length;
  const solid = points.slice(0, pastCount);
  const dotted = points.slice(Math.max(pastCount - 1, 0));
  const first = points[0];
  const last = points[points.length - 1];

  const hovered = hoveredIndex == null ? null : points[hoveredIndex];
  const tooltipText = hovered && toSizeText(hovered.size);
  const tooltipWidth = tooltipText ? tooltipText.length * 7.5 + 20 : 0;
  // 가장자리 점에서도 툴팁이 카드 밖으로 잘리지 않게 한다. 꼬리는 항상 점 바로 위에 둔다
  const tooltipX = hovered
    ? Math.min(
        Math.max(hovered.x - tooltipWidth / 2, 2),
        WIDTH - 2 - tooltipWidth
      )
    : 0;

  return (
    <div className="bg-background-normal w-full rounded-lg">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        role="group"
        aria-label="시장규모 추이"
        className="block w-full"
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0"
              stopColor="currentColor"
              className="text-red-200"
            />
            <stop
              offset="1"
              stopColor="currentColor"
              stopOpacity="0"
              className="text-red-200"
            />
          </linearGradient>
        </defs>
        <text x="16" y="22.5" className="fill-foreground-tetiary text-[13px]">
          시장규모 추이
        </text>
        <line
          x1="36"
          x2="424"
          y1={BASELINE_Y}
          y2={BASELINE_Y}
          strokeWidth="0.5"
          className="stroke-border-tetiary"
        />
        <path
          d={`${toPath(points)} L${last.x} ${BASELINE_Y} L${first.x} ${BASELINE_Y} Z`}
          fill={`url(#${gradientId})`}
        />
        {solid.length > 1 && (
          <path
            d={toPath(solid)}
            fill="none"
            className="stroke-foreground-primary"
          />
        )}
        {dotted.length > 1 && (
          <path
            d={toPath(dotted)}
            fill="none"
            strokeDasharray="2 2"
            className="stroke-foreground-primary"
          />
        )}
        {points.map((point, index) => (
          <g
            key={point.year}
            role="img"
            aria-label={`${point.year}년 ${toSizeText(point.size)}`}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
          >
            <circle
              cx={point.x}
              cy={point.y}
              r={DOT_RADIUS}
              className="fill-foreground-primary"
            />
            {/* 3px 점만으론 hover하기 어려워 투명한 큰 원으로 판정 영역을 넓힌다 */}
            <circle
              cx={point.x}
              cy={point.y}
              r="10"
              className="fill-transparent"
            />
            <text
              x={point.x}
              y="141.5"
              textAnchor="middle"
              className="fill-foreground-normal text-[13px]"
            >
              {point.year}
            </text>
          </g>
        ))}
        {hovered && tooltipText && (
          <g pointerEvents="none">
            <rect
              x={tooltipX}
              y={hovered.y - 40}
              width={tooltipWidth}
              height={TOOLTIP_HEIGHT}
              rx="4"
              className="fill-background-normal-inverse-alpha-50"
            />
            <text
              x={tooltipX + tooltipWidth / 2}
              y={hovered.y - 40 + 17}
              textAnchor="middle"
              className="fill-foreground-normal-reverse text-[13px]"
            >
              {tooltipText}
            </text>
            <path
              d="M3.16795 4.75192L0 0H8L4.83205 4.75192C4.43623 5.34566 3.56377 5.34566 3.16795 4.75192Z"
              transform={`translate(${hovered.x - 4} ${hovered.y - 14})`}
              className="fill-background-normal-inverse-alpha-50"
            />
          </g>
        )}
      </svg>
    </div>
  );
}
