import { FilterChip } from '@/widgets/seed-pool/FilterChip';

export function FilterChipShowcase() {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterChip property="미래사업" />
      <FilterChip property="혁신사업" />
      <FilterChip property="안정사업" />
      <FilterChip property="확장사업" />
    </div>
  );
}
