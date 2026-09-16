import { Outlet } from '@tanstack/react-router';
import { SideMenu } from '@/components/layout/SideMenu';
import { useLogout } from '@/hooks/mutations/auth/useLogout';
import { useAuthStore } from '@/stores/authStore';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';

export function AppLayout() {
  const user = useAuthStore((state) => state.user);
  const { mutate: logout } = useLogout();

  return (
    <div className="flex min-h-screen">
      <SideMenu
        userName={user?.name ?? ''}
        department={
          user?.businessDivision
            ? BUSINESS_DIVISION_LABELS[user.businessDivision]
            : ''
        }
        onLogoutClick={() => logout()}
      />
      <main className="flex min-w-0 flex-1 flex-col">
        <Outlet />
      </main>
    </div>
  );
}
