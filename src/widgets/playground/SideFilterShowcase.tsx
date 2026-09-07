import { SEED_POOL_CATEGORIES } from '@/constants/seedPoolCategories';
import { SideFilter } from '@/widgets/seed-pool/SideFilter';

const DEMO_COUNTS = Object.fromEntries(
  SEED_POOL_CATEGORIES.flatMap((category) =>
    category.children.map((child) => [child.id, 5])
  )
);

export function SideFilterShowcase() {
  return (
    <div className="h-[600px]">
      <SideFilter counts={DEMO_COUNTS} />
    </div>
  );
}
