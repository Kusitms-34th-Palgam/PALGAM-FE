import { z } from 'zod';
import {
  BUSINESS_DIVISION_LABELS,
  type BusinessDivision,
} from '@/types/businessDivision';
import { SEED_POOL_VIEWS } from '@/types/seed-pool/viewType';

// 키는 짧게(cat), 값이 없으면 직렬화하지 않는다 — plan_spec §10
// cat(사업부 뷰)과 mt(메가트렌드 뷰)는 동시에 쓸 수 없다 — 둘 다 오면 cat만 남긴다
// tab·map은 포지셔닝 맵 안에서만 의미가 있다 — tab=saved(저장 맵 탭), map=그 탭에서 열람 중인 저장 맵 id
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
    mt: z.coerce.string().regex(/^\d+$/).optional().catch(undefined),
    view: z.enum(SEED_POOL_VIEWS).optional().catch(undefined),
    tab: z.enum(['saved']).optional().catch(undefined),
    map: z.coerce.string().optional().catch(undefined),
  })
  .transform((search) => {
    const tab = search.view === 'positioning' ? search.tab : undefined;
    return {
      ...search,
      mt: search.cat ? undefined : search.mt,
      tab,
      map: tab === 'saved' ? search.map : undefined,
    };
  });

export type SeedPoolSearch = z.infer<typeof seedPoolSearchSchema>;
