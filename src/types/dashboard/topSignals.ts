import type { SeedPoolProperty } from '@/types/seed-pool/property';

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
      relationType: SeedPoolProperty;
      overallScore: number;
      scoreChange: number;
    }[];
  };
};
