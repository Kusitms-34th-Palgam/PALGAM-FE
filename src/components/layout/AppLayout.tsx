import { Outlet } from '@tanstack/react-router';
import { Header } from '@/components/layout/Header';
import { SideMenu } from '@/components/layout/SideMenu';
import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';

export function AppLayout() {
  return (
    <div className="flex min-h-screen">
      {/* 로그인 미구현이라 유저명·사업부 임시 하드코딩 — 붙으면 유저 스토어 값으로 교체 */}
      <SideMenu userName="김" department="키친솔루션사업부" />
      <div className="flex flex-1 flex-col">
        {/* count API 미구현 — 목 데이터 개수로 대체, 연동되면 seed pool 쿼리 결과로 교체 */}
        <Header seedCount={SEED_POOL_MOCK_SEEDS.length} />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
