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
});
