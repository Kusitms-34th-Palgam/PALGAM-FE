import { seedPoolSearchSchema } from '@/types/seed-pool/searchSchema';

describe('seedPoolSearchSchema', () => {
  it('cat이 없으면 undefined로 파싱된다', () => {
    expect(seedPoolSearchSchema.parse({}).cat).toBeUndefined();
  });

  it('유효한 사업부 값은 그대로 파싱된다', () => {
    expect(seedPoolSearchSchema.parse({ cat: 'BUILTIN_COOKING' }).cat).toBe(
      'BUILTIN_COOKING'
    );
  });

  it('유효하지 않은 cat은 throw 없이 undefined로 fallback된다', () => {
    expect(seedPoolSearchSchema.parse({ cat: 'INVALID' }).cat).toBeUndefined();
    expect(seedPoolSearchSchema.parse({ cat: 123 }).cat).toBeUndefined();
  });

  it('mt는 숫자 문자열이면 그대로 파싱되고, 숫자(BIGINT id)는 문자열로 변환되며, 없으면 undefined다', () => {
    expect(seedPoolSearchSchema.parse({ mt: '1' }).mt).toBe('1');
    expect(seedPoolSearchSchema.parse({ mt: 1 }).mt).toBe('1');
    expect(seedPoolSearchSchema.parse({}).mt).toBeUndefined();
  });

  it('숫자 id 형식이 아닌 mt(옛 링크 포함)는 throw 없이 undefined로 fallback된다', () => {
    expect(seedPoolSearchSchema.parse({ mt: 'abc' }).mt).toBeUndefined();
    expect(
      seedPoolSearchSchema.parse({ mt: 'megatrend-1' }).mt
    ).toBeUndefined();
  });

  it('cat과 mt가 함께 오면 cat만 남기고 mt는 버린다', () => {
    expect(
      seedPoolSearchSchema.parse({ cat: 'LIVING_SOLUTION', mt: '1' })
    ).toEqual({ cat: 'LIVING_SOLUTION' });
  });

  it('view는 trendMap·list·positioning만 허용하고, 없거나 유효하지 않으면 undefined로 fallback된다', () => {
    for (const view of ['trendMap', 'list', 'positioning'] as const) {
      expect(seedPoolSearchSchema.parse({ view }).view).toBe(view);
    }
    expect(seedPoolSearchSchema.parse({}).view).toBeUndefined();
    expect(
      seedPoolSearchSchema.parse({ view: 'INVALID' }).view
    ).toBeUndefined();
  });

  it('cat·mt 배타 처리를 해도 view는 그대로 유지된다', () => {
    expect(
      seedPoolSearchSchema.parse({
        cat: 'LIVING_SOLUTION',
        mt: '1',
        view: 'list',
      })
    ).toEqual({ cat: 'LIVING_SOLUTION', view: 'list' });
  });

  it('tab=saved와 map은 view=positioning일 때만 유지된다', () => {
    expect(
      seedPoolSearchSchema.parse({
        view: 'positioning',
        tab: 'saved',
        map: 'map-1',
      })
    ).toMatchObject({ tab: 'saved', map: 'map-1' });

    const outside = seedPoolSearchSchema.parse({
      view: 'list',
      tab: 'saved',
      map: 'map-1',
    });
    expect(outside.tab).toBeUndefined();
    expect(outside.map).toBeUndefined();
  });

  it('map이 숫자로 들어와도 문자열로 변환해 유지한다', () => {
    expect(
      seedPoolSearchSchema.parse({ view: 'positioning', tab: 'saved', map: 7 })
        .map
    ).toBe('7');
  });

  it('map은 tab=saved일 때만 유지되고, 유효하지 않은 tab은 undefined로 fallback된다', () => {
    expect(
      seedPoolSearchSchema.parse({ view: 'positioning', map: 'map-1' }).map
    ).toBeUndefined();
    expect(
      seedPoolSearchSchema.parse({ view: 'positioning', tab: 'INVALID' }).tab
    ).toBeUndefined();
  });
});
