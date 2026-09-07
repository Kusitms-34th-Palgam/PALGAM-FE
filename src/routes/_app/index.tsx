import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/widgets/home/HomePage';

export const Route = createFileRoute('/_app/')({
  staticData: { title: '홈' },
  component: HomePage,
});
