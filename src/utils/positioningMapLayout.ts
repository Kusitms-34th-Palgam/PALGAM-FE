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

// 포지셔닝 미리보기 배치의 위아래 추가 여백(콘텐츠 px — 화면에는 fit 배율만큼 줄어 보인다)
const PREVIEW_VERTICAL_PADDING_PX = 40;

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

// 겹침 해소 오프셋의 최소 간격(px) — 클러스터 내 가장 큰 블록의 반지름 비례값과 비교해 더 큰 쪽을 쓴다
const MIN_OVERLAP_OFFSET_PX = 32;
// 오프셋을 반지름의 이 비율만큼 주어 큰 블록일수록 더 멀리 벌어지게 한다
const OVERLAP_OFFSET_RADIUS_RATIO = 0.75;

type PositionedBlock = {
  id: number;
  x: number;
  y: number;
  radius: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
};

function distance(a: { x: number; y: number }, b: { x: number; y: number }) {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

// 같은/근접 좌표에 겹쳐 완전히 가려지는 블록들을 대각선(우상단)으로 소량씩 어긋나게 한다.
// 배열 순서 = 렌더 z-order(PositioningMapCanvas가 나중 요소를 위에 그림)라, 나중 블록을
// 우상단으로 옮겨야 먼저 그려진(아래) 블록의 좌하단(점수 위치, Block.tsx 참고)이 드러난다.
// ponytail: 오프셋은 원래 좌표 기준 단일 패스라 클러스터 밖 블록과 다시 겹칠 수 있음 —
// 필요해지면 반복 재배치로 업그레이드.
function declusterOverlaps(
  placed: PositionedBlock[]
): PlacedPositioningMapBlock[] {
  const parent = placed.map((_, index) => index);
  function find(index: number): number {
    while (parent[index] !== index) {
      parent[index] = parent[parent[index]];
      index = parent[index];
    }
    return index;
  }
  function union(a: number, b: number) {
    const rootA = find(a);
    const rootB = find(b);
    if (rootA !== rootB) parent[rootA] = rootB;
  }

  for (let i = 0; i < placed.length; i++) {
    for (let j = i + 1; j < placed.length; j++) {
      if (
        distance(placed[i], placed[j]) <
        placed[i].radius + placed[j].radius
      ) {
        union(i, j);
      }
    }
  }

  // Map은 삽입 순서를 보존하므로, 인덱스 오름차순(=z-order)으로 순회하면
  // 각 클러스터의 멤버 목록도 자동으로 z-order 순이 된다.
  const clusters = new Map<number, number[]>();
  placed.forEach((_, index) => {
    const root = find(index);
    const cluster = clusters.get(root) ?? [];
    cluster.push(index);
    clusters.set(root, cluster);
  });

  const result = placed.map(({ id, x, y }) => ({ id, x, y }));
  for (const cluster of clusters.values()) {
    if (cluster.length < 2) continue;
    const clusterMaxRadius = Math.max(...cluster.map((i) => placed[i].radius));
    const offsetStep = Math.max(
      MIN_OVERLAP_OFFSET_PX,
      clusterMaxRadius * OVERLAP_OFFSET_RADIUS_RATIO
    );
    cluster.forEach((index, order) => {
      if (order === 0) return; // 맨 아래(z-order 첫 블록)는 기준 좌표 유지
      const item = placed[index];
      result[index] = {
        id: item.id,
        x: clamp(item.x + order * offsetStep, item.left, item.right),
        y: clamp(item.y - order * offsetStep, item.top, item.bottom),
      };
    });
  }

  return result;
}

// 백엔드 relativeX/Y(시장 활동도·LG 결손도)는 이미 0~1로 정규화되어 와서 packPositioningMap처럼
// 선택 집합 내 min-max를 다시 계산할 필요가 없다. 다만 백엔드는 X=시장·Y=LG로 내려주는데
// 캔버스 라벨(PositioningMapQuadrantBackground)은 세로=시장성·가로=LG 기회도라 축을 교차 매핑한다.
export function placePositioningMapPreviewBlocks(
  items: PositioningMapPreviewLayoutItem[],
  canvasWidth: number,
  canvasHeight: number
): PlacedPositioningMapBlock[] {
  const placed = items.map((item) => {
    const radius = seedPoolContentPx(SIDE[item.size]) / 2;
    // 블록이 캔버스를 넓게 쓰도록 좌우는 반지름만큼만 비우고, 위아래만 여백을 조금 더 둔다
    const left = radius;
    const right = canvasWidth - radius;
    const top = radius + PREVIEW_VERTICAL_PADDING_PX;
    const bottom = canvasHeight - radius - PREVIEW_VERTICAL_PADDING_PX;

    return {
      id: item.id,
      x: left + item.lgOpportunity * (right - left),
      y: bottom - item.marketActivity * (bottom - top),
      radius,
      left,
      right,
      top,
      bottom,
    };
  });

  return declusterOverlaps(placed);
}
