import type { SeedPoolProperty } from '@/types/seed-pool/property';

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
        relationType: SeedPoolProperty;
        count: number;
      }[];
    }[];
  };
};
