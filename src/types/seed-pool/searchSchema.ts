import { z } from 'zod';
import {
  BUSINESS_DIVISION_LABELS,
  type BusinessDivision,
} from '@/types/businessDivision';
import { SEED_POOL_VIEWS } from '@/types/seed-pool/viewType';

// 키는 짧게(cat), 값이 없으면 직렬화하지 않는다 — plan_spec §10
// cat(사업부 뷰)과 mt(메가트렌드 뷰)는 동시에 쓸 수 없다 — 둘 다 오면 cat만 남긴다
export const seedPoolSearchSchema = z
  .object({
    cat: z
      .enum(
        Object.keys(BUSINESS_DIVISION_LABELS) as [
          BusinessDivision,
          ...BusinessDivision[],
        ]
      )
      .optional()
      .catch(undefined),
    mt: z.string().optional().catch(undefined),
    view: z.enum(SEED_POOL_VIEWS).optional().catch(undefined),
  })
  .transform((search) => ({
    ...search,
    mt: search.cat ? undefined : search.mt,
  }));

export type SeedPoolSearch = z.infer<typeof seedPoolSearchSchema>;
