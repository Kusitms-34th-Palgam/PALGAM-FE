import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import { resolveBusinessView as resolve } from '@/widgets/seed-pool/helpers';

const resolveBusinessView = (ids: string[]) =>
  resolve(ids, SEED_POOL_MOCK_SEEDS);

describe('resolveBusinessView', () => {
  it('선택이 없으면 null (전체 트렌드)', () => {
    expect(resolveBusinessView([])).toBeNull();
  });

  it('사업부를 선택하면 그 사업부의 seeds만 돌려준다', () => {
    const view = resolveBusinessView(['kitchen-solution']);

    expect(view?.unit.id).toBe('kitchen-solution');
    expect(
      view?.seeds.every((seed) => seed.category === 'kitchen-solution')
    ).toBe(true);
  });

  it('사업부 id와 매칭되지 않으면 null (전체 트렌드)', () => {
    expect(resolveBusinessView(['megatrend-1'])).toBeNull();
  });
});
