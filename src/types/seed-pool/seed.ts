import type { SeedPoolProperty } from '@/types/seed-pool/property';

export type BlockSize = 'xs' | 's' | 'm' | 'l' | 'xl';

export type Seed = {
  id: string;
  name: string;
  score: number;
  category: string;
  product: string;
  property: SeedPoolProperty;
};
