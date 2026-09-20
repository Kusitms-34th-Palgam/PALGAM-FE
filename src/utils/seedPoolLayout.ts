import type { BlockSize } from '@/types/seed-pool/seed';

// xs 50px + 거터 8px (plan_spec §7.1). 블록 렌더 크기 = CELL_PX × (변 셀 수) − GUTTER_PX.
export const CELL_PX = 58;
export const GUTTER_PX = 8;

// 격자 셀 수 → 렌더 px. 빈 레이아웃(cells 0)이면 0.
export function seedPoolContentPx(cells: number): number {
  return Math.max(0, cells * CELL_PX - GUTTER_PX);
}

export type LayoutItem = { id: string; size: BlockSize; score: number };

export type PlacedBlock = {
  id: string;
  col: number;
  row: number;
  size: BlockSize;
};

export type SeedPoolLayout = {
  blocks: PlacedBlock[];
  cols: number;
  rows: number;
};

export const SIDE: Record<BlockSize, number> = {
  xs: 1,
  s: 2,
  m: 3,
  l: 5,
  xl: 8,
};

export type SeedPoolLayoutMode = 'centered' | 'business';

// business 모드에서 y축 비용 가중치. 띠 안에서 바닥부터 채우는 편향 — 낮을수록 위(띠 천장)로
// 붙고, 높을수록 바닥 한 줄에 몰린다. 2.5는 Figma UT 차트 형태에 맞춘 값이다.
const BUSINESS_Y_WEIGHT = 2.5;

// business 뷰에서 블록이 쌓일 수 있는 최대 높이(격자 셀) = xl 블록 변(8칸) 고정.
// 트렌드 구성·실제 최대 블록 크기와 무관한 상수라 프레임 높이가 예측 가능해진다.
const BUSINESS_MAX_STACK = SIDE.xl;

// 그리디 최근접 슬롯 패킹 (plan_spec §7.2). 격자 좌표는 정수·음수 허용, 결과는 결정적.
// centered: 강한 블록이 중앙. business: 가장 큰 블록이 좌측하단에 앵커되고, 나머지는 고정 높이
// 띠(BUSINESS_MAX_STACK) 안에서 우측으로 채워지며 작아진다(사업부 뷰).
export function packSeedPool(
  items: LayoutItem[],
  mode: SeedPoolLayoutMode = 'centered'
): SeedPoolLayout {
  const sorted = [...items].sort(
    (a, b) =>
      SIDE[b.size] - SIDE[a.size] ||
      b.score - a.score ||
      (a.id < b.id ? -1 : a.id > b.id ? 1 : 0)
  );

  const key = (c: number, r: number) => `${c},${r}`;
  const occupied = new Set<string>();
  const placed: PlacedBlock[] = [];

  let minCol = 0;
  let maxCol = 0;
  let minRow = 0;
  let maxRow = 0;

  const fits = (c: number, r: number, k: number) => {
    for (let dr = 0; dr < k; dr++) {
      for (let dc = 0; dc < k; dc++) {
        if (occupied.has(key(c + dc, r + dr))) return false;
      }
    }
    return true;
  };

  const touches = (c: number, r: number, k: number) => {
    for (let d = -1; d <= k; d++) {
      if (occupied.has(key(c + d, r - 1)) || occupied.has(key(c + d, r + k))) {
        return true;
      }
      if (occupied.has(key(c - 1, r + d)) || occupied.has(key(c + k, r + d))) {
        return true;
      }
    }
    return false;
  };

  const commit = (item: LayoutItem, c: number, r: number) => {
    const k = SIDE[item.size];
    for (let dr = 0; dr < k; dr++) {
      for (let dc = 0; dc < k; dc++) {
        occupied.add(key(c + dc, r + dr));
      }
    }
    placed.push({ id: item.id, col: c, row: r, size: item.size });
    minCol = Math.min(minCol, c);
    maxCol = Math.max(maxCol, c + k - 1);
    minRow = Math.min(minRow, r);
    maxRow = Math.max(maxRow, r + k - 1);
  };

  // 비용 = 블록 중심의 원점 거리². centered는 원점=배치 중앙(강한 블록이 중앙),
  // business는 원점=좌측하단 바닥 모서리라 강한 블록이 좌측하단에 모인다.
  const cost = (c: number, r: number, k: number) => {
    const cx = c + k / 2;
    const cy = r + k / 2;
    return mode === 'business'
      ? cx * cx + BUSINESS_Y_WEIGHT * cy * cy
      : cx * cx + cy * cy;
  };

  sorted.forEach((item, index) => {
    const k = SIDE[item.size];

    if (index === 0) {
      if (mode === 'business') {
        // 첫(가장 큰) 블록을 바닥선 row -1에 붙여 좌측하단에 앵커한다
        maxRow = -1;
        commit(item, 0, -k);
      } else {
        const start = -Math.floor(k / 2);
        commit(item, start, start);
      }
      return;
    }

    let best: { c: number; r: number } | null = null;
    let bestCost = Infinity;

    for (let r = minRow - k; r <= maxRow + 1; r++) {
      for (let c = minCol - k; c <= maxCol + 1; c++) {
        // business: 좌측하단 앵커 기준 c≥0, 바닥선(row -1) 위, 고정 띠 높이 이내
        if (
          mode === 'business' &&
          (c < 0 || r > -k || r < -BUSINESS_MAX_STACK)
        ) {
          continue;
        }
        if (!fits(c, r, k) || !touches(c, r, k)) continue;
        const cur = cost(c, r, k);
        if (cur < bestCost) {
          best = { c, r };
          bestCost = cur;
        }
      }
    }

    // centered는 맞닿는 후보를 스캔이 전부 덮어 best가 항상 존재한다. business는 띠 제약
    // 때문에 맞닿는 슬롯이 없을 수 있어, 그때는 우측 새 열 바닥에 이어 붙인다.
    if (!best) {
      if (mode === 'business') best = { c: maxCol + 1, r: -k };
      else throw new Error('packSeedPool: 배치 슬롯을 찾지 못함 (도달 불가)');
    }
    commit(item, best.c, best.r);
  });

  if (!placed.length) return { blocks: [], cols: 0, rows: 0 };

  return {
    blocks: placed.map((b) => ({
      ...b,
      col: b.col - minCol,
      row: b.row - minRow,
    })),
    cols: maxCol - minCol + 1,
    rows: maxRow - minRow + 1,
  };
}
