import { Outlet } from '@tanstack/react-router';
import { Header } from '@/components/layout/Header';
import { GlobalSideNav } from '@/components/layout/GlobalSideNav';

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      <GlobalSideNav />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
