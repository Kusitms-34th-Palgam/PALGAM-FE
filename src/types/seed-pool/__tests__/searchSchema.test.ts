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

  it('mt는 문자열이면 그대로 파싱되고, 문자열이 아니면 undefined로 fallback된다', () => {
    expect(seedPoolSearchSchema.parse({ mt: 'megatrend-1' }).mt).toBe(
      'megatrend-1'
    );
    expect(seedPoolSearchSchema.parse({ mt: 1 }).mt).toBeUndefined();
    expect(seedPoolSearchSchema.parse({}).mt).toBeUndefined();
  });

  it('cat과 mt가 함께 오면 cat만 남기고 mt는 버린다', () => {
    expect(
      seedPoolSearchSchema.parse({ cat: 'LIVING_SOLUTION', mt: 'megatrend-1' })
    ).toEqual({ cat: 'LIVING_SOLUTION' });
  });
});
