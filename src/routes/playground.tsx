import { createFileRoute, redirect } from '@tanstack/react-router';
import { useAuthStore } from '@/stores/authStore';
import { PlaygroundPage } from '@/widgets/playground/PlaygroundPage';

export const Route = createFileRoute('/playground')({
  beforeLoad: () => {
    if (!useAuthStore.getState().accessToken) {
      throw redirect({ to: '/login' });
    }
  },
  component: PlaygroundPage,
});
