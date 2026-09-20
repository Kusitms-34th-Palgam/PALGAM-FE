import { createFileRoute } from '@tanstack/react-router';
import { SeedPoolPage } from '@/widgets/seed-pool/SeedPoolPage';
import { seedPoolSearchSchema } from '@/types/seed-pool/searchSchema';

export const Route = createFileRoute('/_app/seed-pool')({
  validateSearch: seedPoolSearchSchema,
  staticData: { title: '트렌드 맵 — 신호 탐색' },
  component: SeedPoolPage,
});
