import type { BlockSize } from '@/types/seed-pool/seed';
import { SIDE, seedPoolContentPx } from '@/utils/seedPoolLayout';

export type PositioningMapLayoutItem = {
  id: number;
  marketabilityScore: number;
  lgOpportunityScore: number;
  size: BlockSize;
};

export type PlacedPositioningMapBlock = { id: number; x: number; y: number };

// 블록이 캔버스 가장자리에서 잘리지 않게 두는 여백(px)
export const CANVAS_PADDING_PX = 80;

// 사분면 축(PositioningMapQuadrantBackground)이 콘텐츠 영역 경계 밖으로 더 그려지는 정도
export const AXIS_OVERDRAW_PX = 1000;

// 0~1 정규화 — 축의 min===max(전부 동점)면 0.5(중앙)로 고정해 0/0 나눗셈을 피한다
function normalize(value: number, min: number, max: number): number {
  return min === max ? 0.5 : (value - min) / (max - min);
}

// 선택된 블록들 사이의 상대적 비교로 사분면 좌표를 계산한다(plan_spec 밖 임시 축 — Seed 타입 주석 참고).
// 세로(시장성): 점수가 높을수록 위(작은 y). 가로(LG 기회도): 점수가 높을수록 오른쪽(큰 x).
// 여백은 CANVAS_PADDING_PX와 블록 자신의 반지름 중 큰 값 — 큰 블록이 가장자리에서 잘리지 않는다.
// packSeedPool(src/utils/seedPoolLayout.ts)과 같은 위치·컨벤션의 순수 함수이되, 격자 스냅이 아니라
// 연속 좌표를 반환한다.
export function packPositioningMap(
  items: PositioningMapLayoutItem[],
  canvasWidth: number,
  canvasHeight: number
): PlacedPositioningMapBlock[] {
  if (items.length === 0) return [];

  const marketabilityScores = items.map((item) => item.marketabilityScore);
  const opportunityScores = items.map((item) => item.lgOpportunityScore);
  const marketabilityMin = Math.min(...marketabilityScores);
  const marketabilityMax = Math.max(...marketabilityScores);
  const opportunityMin = Math.min(...opportunityScores);
  const opportunityMax = Math.max(...opportunityScores);

  return items.map((item) => {
    const radius = seedPoolContentPx(SIDE[item.size]) / 2;
    const margin = Math.max(CANVAS_PADDING_PX, radius);
    const left = margin;
    const right = canvasWidth - margin;
    const top = margin;
    const bottom = canvasHeight - margin;

    const marketabilityRatio = normalize(
      item.marketabilityScore,
      marketabilityMin,
      marketabilityMax
    );
    const opportunityRatio = normalize(
      item.lgOpportunityScore,
      opportunityMin,
      opportunityMax
    );

    return {
      id: item.id,
      x: left + opportunityRatio * (right - left),
      y: bottom - marketabilityRatio * (bottom - top),
    };
  });
}

export type PositioningMapPreviewLayoutItem = {
  id: number;
  marketActivity: number; // 백엔드 relativeX
  lgOpportunity: number; // 백엔드 relativeY
  size: BlockSize;
};

// 백엔드 relativeX/Y(시장 활동도·LG 결손도)는 이미 0~1로 정규화되어 와서 packPositioningMap처럼
// 선택 집합 내 min-max를 다시 계산할 필요가 없다. 다만 백엔드는 X=시장·Y=LG로 내려주는데
// 캔버스 라벨(PositioningMapQuadrantBackground)은 세로=시장성·가로=LG 기회도라 축을 교차 매핑한다.
export function placePositioningMapPreviewBlocks(
  items: PositioningMapPreviewLayoutItem[],
  canvasWidth: number,
  canvasHeight: number
): PlacedPositioningMapBlock[] {
  return items.map((item) => {
    const radius = seedPoolContentPx(SIDE[item.size]) / 2;
    const margin = Math.max(CANVAS_PADDING_PX, radius);
    const left = margin;
    const right = canvasWidth - margin;
    const top = margin;
    const bottom = canvasHeight - margin;

    return {
      id: item.id,
      x: left + item.lgOpportunity * (right - left),
      y: bottom - item.marketActivity * (bottom - top),
    };
  });
}
