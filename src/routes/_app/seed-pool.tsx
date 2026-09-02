import { createFileRoute } from '@tanstack/react-router';
import { SeedPoolPage } from '@/widgets/seed-pool/SeedPoolPage';

export const Route = createFileRoute('/_app/seed-pool')({
  staticData: { title: 'Seed Pool' },
  component: SeedPoolPage,
});
