import { Link } from '@tanstack/react-router';
import { cn } from '@/utils/cn';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/seed-pool', label: 'Seed Pool' },
  { to: '/insight', label: 'Insight' },
] as const;

export function GlobalSideNav() {
  return (
    <nav className="flex w-48 flex-col gap-1 border-r border-gray-200 p-4">
      {NAV_ITEMS.map((item) => (
        <Link
          key={item.to}
          to={item.to}
          className={cn(
            'rounded-md px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100'
          )}
          activeProps={{ className: 'bg-gray-100 text-gray-900' }}
          activeOptions={{ exact: item.to === '/' }}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
