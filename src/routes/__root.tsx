import { Outlet, createRootRoute } from '@tanstack/react-router';

declare module '@tanstack/react-router' {
  interface StaticDataRouteOption {
    title?: string;
  }
}

export const Route = createRootRoute({
  component: () => <Outlet />,
});
