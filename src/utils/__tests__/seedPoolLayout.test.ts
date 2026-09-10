import {
  CELL_PX,
  GUTTER_PX,
  packSeedPool,
  seedPoolContentPx,
  type LayoutItem,
} from '@/utils/seedPoolLayout';

const SIDE = { xs: 1, s: 2, m: 3, l: 5, xl: 8 } as const;

type Placed = ReturnType<typeof packSeedPool>['blocks'][number];

function makeItems(sizes: LayoutItem['size'][]): LayoutItem[] {
  return sizes.map((size, i) => ({
    id: `b${i}`,
    size,
    score: sizes.length - i,
  }));
}

function center(b: Placed): [number, number] {
  const k = SIDE[b.size];
  return [b.col + k / 2, b.row + k / 2];
}

function hasOverlap(layout: ReturnType<typeof packSeedPool>): boolean {
  const cells = new Set<string>();
  for (const block of layout.blocks) {
    const k = SIDE[block.size];
    for (let dr = 0; dr < k; dr++) {
      for (let dc = 0; dc < k; dc++) {
        const cell = `${block.col + dc},${block.row + dr}`;
        if (cells.has(cell)) return true;
        cells.add(cell);
      }
    }
  }
  return false;
}

const MIXED: LayoutItem['size'][] = [
  'l',
  'm',
  'm',
  's',
  's',
  's',
  's',
  'xs',
  'xs',
  'xs',
  'xs',
  'xs',
  'xs',
  'xs',
  'xs',
  'xs',
];

describe('packSeedPool', () => {
  it('입력 순서가 달라도 같은 집합이면 동일한 배치를 반환한다 (id 타이브레이크)', () => {
    // 강도를 전부 같게 두면 정렬은 변 길이 → id 로만 갈린다
    const sizes: LayoutItem['size'][] = [
      'm',
      's',
      's',
      'xs',
      'xs',
      'xs',
      'l',
      'xs',
    ];
    const base: LayoutItem[] = sizes.map((size, i) => ({
      id: `t${i}`,
      size,
      score: 50,
    }));
    const shuffled = [4, 0, 7, 2, 6, 1, 3, 5].map((i) => base[i]);

    expect(packSeedPool(shuffled)).toEqual(packSeedPool(base));
  });

  it('어떤 두 블록도 셀이 겹치지 않는다', () => {
    expect(hasOverlap(packSeedPool(makeItems(['xl', ...MIXED])))).toBe(false);
  });

  it('모든 입력 블록이 배치된다', () => {
    const items = makeItems(MIXED);
    const layout = packSeedPool(items);
    expect(layout.blocks.map((b) => b.id).sort()).toEqual(
      items.map((i) => i.id).sort()
    );
  });

  it('정규화 좌표가 전부 [0, cols) × [0, rows) 안에 들어간다', () => {
    const layout = packSeedPool(makeItems(['xl', ...MIXED]));
    for (const b of layout.blocks) {
      const k = SIDE[b.size];
      expect(b.col).toBeGreaterThanOrEqual(0);
      expect(b.row).toBeGreaterThanOrEqual(0);
      expect(b.col + k).toBeLessThanOrEqual(layout.cols);
      expect(b.row + k).toBeLessThanOrEqual(layout.rows);
    }
  });

  it('큰 블록이 작은 블록보다 중심에 가깝다', () => {
    const layout = packSeedPool(makeItems(MIXED));
    const centers = layout.blocks.map(center);
    const mx = centers.reduce((s, [x]) => s + x, 0) / centers.length;
    const my = centers.reduce((s, [, y]) => s + y, 0) / centers.length;
    const distTo = (b: Placed) => {
      const [x, y] = center(b);
      return (x - mx) ** 2 + (y - my) ** 2;
    };
    const avg = (bs: Placed[]) =>
      bs.reduce((s, b) => s + distTo(b), 0) / bs.length;

    const large = layout.blocks.filter((b) => b.size === 'l' || b.size === 'm');
    const small = layout.blocks.filter((b) => b.size === 'xs');
    expect(avg(large)).toBeLessThan(avg(small));
  });

  it('빈 입력이면 blocks 없이 cols·rows 0', () => {
    expect(packSeedPool([])).toEqual({ blocks: [], cols: 0, rows: 0 });
  });
});

describe('packSeedPool - business 모드', () => {
  const items = makeItems(['xl', ...MIXED]);
  const biggest = (layout: ReturnType<typeof packSeedPool>) =>
    layout.blocks.find((b) => b.size === 'xl')!;

  it('가장 큰 블록이 좌측(col 0)·바닥(row+변 = rows)에 앵커된다', () => {
    const layout = packSeedPool(items, 'business');
    const xl = biggest(layout);
    expect(xl.col).toBe(0);
    expect(xl.row + SIDE.xl).toBe(layout.rows);
  });

  it('어떤 블록도 바닥선 아래로 내려가지 않는다 (전부 바닥 정렬 이하)', () => {
    const layout = packSeedPool(items, 'business');
    for (const b of layout.blocks) {
      expect(b.row + SIDE[b.size]).toBeLessThanOrEqual(layout.rows);
    }
  });

  it('쌓임 높이가 고정 상한(xl 블록 변 = 8칸)을 넘지 않는다', () => {
    // 작은 블록을 잔뜩 넣어도 가장 큰 블록 위로 쌓이지 않고 우측으로 흐른다
    const many = packSeedPool(
      makeItems(['xl', ...Array<LayoutItem['size']>(24).fill('s')]),
      'business'
    );
    expect(many.rows).toBe(SIDE.xl);
    expect(many.cols).toBeGreaterThan(SIDE.xl);
  });

  it('겹치지 않고 모든 블록이 [0,cols)×[0,rows) 안에 들어간다', () => {
    const layout = packSeedPool(items, 'business');
    expect(hasOverlap(layout)).toBe(false);
    for (const b of layout.blocks) {
      const k = SIDE[b.size];
      expect(b.col).toBeGreaterThanOrEqual(0);
      expect(b.row).toBeGreaterThanOrEqual(0);
      expect(b.col + k).toBeLessThanOrEqual(layout.cols);
      expect(b.row + k).toBeLessThanOrEqual(layout.rows);
    }
  });

  it('입력 순서가 달라도 같은 집합이면 동일한 배치를 반환한다', () => {
    const shuffled = [...items].reverse();
    expect(packSeedPool(shuffled, 'business')).toEqual(
      packSeedPool(items, 'business')
    );
  });

  it('작은 블록일수록 좌측하단 원점에서 멀다', () => {
    const layout = packSeedPool(items, 'business');
    const distToOrigin = (b: Placed) => {
      const [x, y] = center(b);
      return x * x + (layout.rows - y) ** 2;
    };
    const large = layout.blocks.filter(
      (b) => b.size === 'l' || b.size === 'xl'
    );
    const small = layout.blocks.filter((b) => b.size === 'xs');
    const avg = (bs: Placed[]) =>
      bs.reduce((s, b) => s + distToOrigin(b), 0) / bs.length;
    expect(avg(large)).toBeLessThan(avg(small));
  });

  it('면적 점유율이 50%를 넘는다 (BUSINESS_Y_WEIGHT를 낮추면 1블록 폭 사슬로 무너짐)', () => {
    const layout = packSeedPool(items, 'business');
    const filled = layout.blocks.reduce((s, b) => s + SIDE[b.size] ** 2, 0);
    expect(filled / (layout.cols * layout.rows)).toBeGreaterThan(0.5);
  });
});

describe('seedPoolContentPx', () => {
  // Block.tsx의 SIZE_STYLE px 값과 반드시 일치해야 한다 (한쪽만 바뀌면 격자가 어긋난다)
  it('셀 수 → 렌더 px 는 CELL_PX × n − GUTTER_PX', () => {
    expect(seedPoolContentPx(1)).toBe(50); // xs
    expect(seedPoolContentPx(2)).toBe(108); // s
    expect(seedPoolContentPx(3)).toBe(166); // m
    expect(seedPoolContentPx(5)).toBe(282); // l
    expect(seedPoolContentPx(8)).toBe(456); // xl
    expect(CELL_PX * 3 - GUTTER_PX).toBe(seedPoolContentPx(3));
  });

  it('빈 레이아웃(0셀)이면 0', () => {
    expect(seedPoolContentPx(0)).toBe(0);
  });
});
