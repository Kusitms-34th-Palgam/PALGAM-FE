import type { BusinessDivision } from '@/types/businessDivision';

export type TopSignalsParams = {
  businessScope?: 'MY_DIVISION' | 'ALL';
};

export type TopSignalsResponse = {
  success: boolean;
  data: {
    items: {
      rank: number;
      id: number;
      title: string;
      businessDivision: BusinessDivision;
      overallScore: number;
      scoreChange: number;
    }[];
  };
};
