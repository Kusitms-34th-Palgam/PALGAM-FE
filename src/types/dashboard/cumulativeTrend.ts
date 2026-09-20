import type { BusinessDivision } from '@/types/businessDivision';

export type CumulativeTrendPeriod = 'WEEKLY' | 'DAILY';

export type CumulativeTrendParams = {
  period?: CumulativeTrendPeriod;
};

export type CumulativeTrendResponse = {
  success: boolean;
  data: {
    items: {
      period: string;
      categories: {
        businessDivision: BusinessDivision;
        count: number;
      }[];
    }[];
  };
};
