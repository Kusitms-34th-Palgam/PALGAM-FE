import { createFileRoute } from '@tanstack/react-router';
import { InsightPage } from '@/widgets/insight/InsightPage';

export const Route = createFileRoute('/_app/insight')({
  staticData: { title: 'Insight' },
  component: InsightPage,
});
