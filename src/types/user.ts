import type { BusinessDivision } from '@/types/businessDivision';

export type User = {
  id: number;
  lgUserId: string;
  name: string;
  businessDivision: BusinessDivision | null;
};
