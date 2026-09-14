import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import {
  countVisibleSeeds,
  resolveBusinessView as resolve,
} from '@/widgets/seed-pool/helpers';

const ALL_PROPERTIES: SeedPoolProperty[] = [
  '미래사업',
  '혁신사업',
  '안정사업',
  '확장사업',
];

const resolveBusinessView = (ids: string[]) =>
  resolve(ids, SEED_POOL_MOCK_SEEDS);

describe('resolveBusinessView', () => {
  it('선택이 없으면 null (전체 트렌드)', () => {
    expect(resolveBusinessView([])).toBeNull();
  });

  it('사업부 하위 품목 일부를 선택하면 그 사업부 seeds와 선택 품목 label을 돌려준다', () => {
    const view = resolveBusinessView([
      'kitchen-solution-fridge',
      'kitchen-solution-water-purifier',
    ]);

    expect(view?.unit.id).toBe('kitchen-solution');
    expect(
      view?.seeds.every((seed) => seed.category === 'kitchen-solution')
    ).toBe(true);
    expect(view?.visibleProducts).toEqual(['냉장고', '정수기']);
  });

  it('사업부 하위 품목을 전부 선택하면 visibleProducts는 null (전체 표시)', () => {
    const everyChild = [
      'kitchen-solution-fridge',
      'kitchen-solution-kimchi-fridge',
      'kitchen-solution-water-purifier',
      'kitchen-solution-dishwasher',
      'kitchen-solution-microwave',
      'kitchen-solution-induction',
      'kitchen-solution-convection-oven',
      'kitchen-solution-wine-cellar',
      'kitchen-solution-etc',
    ];

    const view = resolveBusinessView(everyChild);
    expect(view?.visibleProducts).toBeNull();
  });

  it('하위 품목이 없는 사업부는 자기 id로 선택되고 visibleProducts는 null', () => {
    const view = resolveBusinessView(['living-solution']);

    expect(view?.unit.id).toBe('living-solution');
    expect(view?.visibleProducts).toBeNull();
    expect(
      view?.seeds.every((seed) => seed.category === 'living-solution')
    ).toBe(true);
  });
});

describe('countVisibleSeeds', () => {
  it('visibleProducts·visibleProperties 모두 null 상당(전체 표시)이면 전체 개수를 돌려준다', () => {
    const view = resolveBusinessView(['living-solution'])!;

    expect(
      countVisibleSeeds(view.seeds, view.visibleProducts, ALL_PROPERTIES)
    ).toBe(view.seeds.length);
  });

  it('품목 필터로 실제 보이는 블록 수를 센다 (일부 선택 시 전체 이하)', () => {
    const view = resolveBusinessView(['kitchen-solution-fridge'])!;
    const fridgeSeeds = view.seeds.filter((seed) => seed.product === '냉장고');

    const count = countVisibleSeeds(
      view.seeds,
      view.visibleProducts,
      ALL_PROPERTIES
    );
    expect(count).toBe(fridgeSeeds.length);
    expect(count).toBeLessThanOrEqual(view.seeds.length);
  });

  it('LG 연관성 필터로 걸러진 property만 센다', () => {
    const view = resolveBusinessView(['living-solution'])!;
    const futureCount = view.seeds.filter(
      (seed) => seed.property === '미래사업'
    ).length;

    expect(
      countVisibleSeeds(view.seeds, view.visibleProducts, ['미래사업'])
    ).toBe(futureCount);
  });
});
