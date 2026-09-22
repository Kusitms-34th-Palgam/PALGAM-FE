import type { BusinessDivision } from '@/types/businessDivision';

export type UpdateDepartmentParams = {
  businessDivision: string;
};

export type UpdateDepartmentResponse = {
  success: boolean;
  data: {
    businessDivision: BusinessDivision;
  };
};
