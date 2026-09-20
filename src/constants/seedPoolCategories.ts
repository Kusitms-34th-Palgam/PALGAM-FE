import {
  BUSINESS_DIVISION_LABELS,
  type BusinessDivision,
} from '@/types/businessDivision';
import { BUSINESS_DIVISION_ORDER } from '@/constants/businessDivisionStyle';

export type SeedPoolCategory = {
  id: BusinessDivision;
  label: string;
};

export const SEED_POOL_CATEGORIES: SeedPoolCategory[] =
  BUSINESS_DIVISION_ORDER.map((id) => ({
    id,
    label: BUSINESS_DIVISION_LABELS[id],
  }));
