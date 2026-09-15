import { MEGATRENDS } from '@/constants/megatrends';
import { SideFilter } from '@/widgets/seed-pool/SideFilter';

const DEMO_COUNTS = Object.fromEntries(
  MEGATRENDS.map((megatrend) => [megatrend.id, 5])
);

export function SideFilterShowcase() {
  return (
    <div className="h-[600px]">
      <SideFilter counts={DEMO_COUNTS} />
    </div>
  );
}
