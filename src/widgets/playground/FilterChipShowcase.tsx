import { FilterChip } from '@/widgets/seed-pool/FilterChip';

export function FilterChipShowcase() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterChip property="FUTURE" />
      <FilterChip property="INNOVATION" />
      <FilterChip property="STABLE" />
      <FilterChip property="EXPANSION" />
    </div>
  );
}
