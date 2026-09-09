import type { BlockSize } from '@/types/seed-pool/seed';

// xs 50px + 거터 8px (plan_spec §7.1). 블록 렌더 크기 = CELL_PX × (변 셀 수) − 8.
export const CELL_PX = 58;

export type SeedPoolLayoutMode = 'default' | 'category';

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

const SIDE: Record<BlockSize, number> = { xs: 1, s: 2, m: 3, l: 5, xl: 8 };

// 그리디 최근접 슬롯 패킹 (plan_spec §7.2). 격자 좌표는 정수·음수 허용, 결과는 결정적.
export function packSeedPool(
  items: LayoutItem[],
  mode: SeedPoolLayoutMode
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

  // category: 가장 큰 블록(먼저 배치)이 좌하단 앵커로 남도록, 이후 블록은 우상단(cy-cx 최소)으로 민다
  const cost = (c: number, r: number, k: number): [number, number] => {
    const cx = c + k / 2;
    const cy = r + k / 2;
    if (mode === 'category') return [cy - cx, cx + cy];
    return [cx * cx + cy * cy, 0];
  };

  sorted.forEach((item, index) => {
    const k = SIDE[item.size];

    if (index === 0) {
      const start = -Math.floor(k / 2);
      commit(item, start, start);
      return;
    }

    let best: { c: number; r: number } | null = null;
    let bestCost: [number, number] = [Infinity, Infinity];

    for (let r = minRow - k; r <= maxRow + 1; r++) {
      for (let c = minCol - k; c <= maxCol + 1; c++) {
        if (!fits(c, r, k) || !touches(c, r, k)) continue;
        const cur = cost(c, r, k);
        if (
          cur[0] < bestCost[0] ||
          (cur[0] === bestCost[0] && cur[1] < bestCost[1])
        ) {
          best = { c, r };
          bestCost = cur;
        }
      }
    }

    // ponytail: 오목 케이스에서 전수 스캔이 후보를 못 찾으면 오른쪽 끝에 붙인다
    commit(item, best?.c ?? maxCol + 1, best?.r ?? 0);
  });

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
