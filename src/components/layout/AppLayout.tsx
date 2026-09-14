import { Outlet } from '@tanstack/react-router';
import { SideMenu } from '@/components/layout/SideMenu';

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      {/* 로그인 미구현이라 유저명·사업부 임시 하드코딩 — 붙으면 유저 스토어 값으로 교체 */}
      <SideMenu userName="김" department="키친솔루션사업부" />
      <main className="flex flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}
