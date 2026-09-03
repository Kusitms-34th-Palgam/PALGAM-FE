import { createFileRoute } from '@tanstack/react-router';
import { PlaygroundPage } from '@/widgets/playground/PlaygroundPage';

export const Route = createFileRoute('/playground')({
  component: PlaygroundPage,
});
