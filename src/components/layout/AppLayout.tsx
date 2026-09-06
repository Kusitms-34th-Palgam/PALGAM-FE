import { Outlet } from '@tanstack/react-router';
import { Header } from '@/components/layout/Header';
import { SideMenu } from '@/components/layout/SideMenu';

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      {/* 로그인 미구현이라 유저명 임시 하드코딩 — 붙으면 유저 스토어 값으로 교체 */}
      <SideMenu userName="김" />
      <div className="flex flex-1 flex-col">
        <Header />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
