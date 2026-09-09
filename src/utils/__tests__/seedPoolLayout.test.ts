import { packSeedPool, type LayoutItem } from '@/utils/seedPoolLayout';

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
        const key = `${block.col + dc},${block.row + dr}`;
        if (cells.has(key)) return true;
        cells.add(key);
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
  it('같은 입력에 대해 항상 동일한 배치를 반환한다', () => {
    const items = makeItems(['m', 'xs', 's', 'l', 'xs', 'xs', 's', 'm']);
    expect(packSeedPool(items, 'default')).toEqual(
      packSeedPool(items, 'default')
    );
  });

  it('어떤 두 블록도 셀이 겹치지 않는다', () => {
    const items = makeItems(['xl', ...MIXED]);
    expect(hasOverlap(packSeedPool(items, 'default'))).toBe(false);
    expect(hasOverlap(packSeedPool(items, 'category'))).toBe(false);
  });

  it('모든 입력 블록이 배치된다', () => {
    const items = makeItems(MIXED);
    const layout = packSeedPool(items, 'default');
    expect(layout.blocks.map((b) => b.id).sort()).toEqual(
      items.map((i) => i.id).sort()
    );
  });

  it('default 모드에서 큰 블록이 작은 블록보다 중심에 가깝다', () => {
    const layout = packSeedPool(makeItems(MIXED), 'default');
    const centers = layout.blocks.map(center);
    const cx = centers.reduce((s, [x]) => s + x, 0) / centers.length;
    const cy = centers.reduce((s, [, y]) => s + y, 0) / centers.length;
    const distTo = (b: Placed) => {
      const [x, y] = center(b);
      return (x - cx) ** 2 + (y - cy) ** 2;
    };
    const avg = (bs: Placed[]) =>
      bs.reduce((s, b) => s + distTo(b), 0) / bs.length;

    const large = layout.blocks.filter((b) => b.size === 'l' || b.size === 'm');
    const small = layout.blocks.filter((b) => b.size === 'xs');
    expect(avg(large)).toBeLessThan(avg(small));
  });

  it('category 모드에서 큰 블록이 작은 블록보다 좌하단(cx-cy 작음)에 놓인다', () => {
    const layout = packSeedPool(makeItems(MIXED), 'category');
    const diag = (b: Placed) => {
      const [x, y] = center(b);
      return x - y;
    };
    const avg = (bs: Placed[]) =>
      bs.reduce((s, b) => s + diag(b), 0) / bs.length;

    const large = layout.blocks.filter((b) => b.size === 'l' || b.size === 'm');
    const small = layout.blocks.filter((b) => b.size === 'xs');
    expect(avg(large)).toBeLessThan(avg(small));
  });
});
