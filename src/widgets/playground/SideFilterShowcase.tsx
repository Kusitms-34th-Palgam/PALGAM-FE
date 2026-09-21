import type { Megatrend } from '@/types/megatrend/megatrend';
import { SideFilter } from '@/widgets/seed-pool/SideFilter';

const DEMO_MEGATRENDS: Megatrend[] = [
  { id: 1, name: '1인 가구' },
  { id: 2, name: '펫' },
  { id: 3, name: '건강·웰니스' },
];

const DEMO_COUNTS = Object.fromEntries(
  DEMO_MEGATRENDS.map((megatrend) => [megatrend.id, 5])
);

export function SideFilterShowcase() {
  return (
    <div className="h-[600px]">
      <SideFilter megatrends={DEMO_MEGATRENDS} counts={DEMO_COUNTS} />
    </div>
  );
}
