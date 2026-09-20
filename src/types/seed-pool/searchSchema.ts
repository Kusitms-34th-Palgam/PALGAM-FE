import { z } from 'zod';
import {
  BUSINESS_DIVISION_LABELS,
  type BusinessDivision,
} from '@/types/businessDivision';

// 키는 짧게(cat), 값이 없으면 직렬화하지 않는다 — plan_spec §10
export const seedPoolSearchSchema = z.object({
  cat: z
    .enum(
      Object.keys(BUSINESS_DIVISION_LABELS) as [
        BusinessDivision,
        ...BusinessDivision[],
      ]
    )
    .optional()
    .catch(undefined),
});

export type SeedPoolSearch = z.infer<typeof seedPoolSearchSchema>;
