import FilterSIcon from '@/assets/icons/FilterS.svg?react';
import InfoIcon from '@/assets/icons/InfoL.svg?react';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import { FilterChip } from './FilterChip';

// Figma node 1919-23873 순서 (SEED_POOL_PROPERTY_ORDER는 확장·안정 순서가 달라 안 씀)
const PROPERTIES: SeedPoolProperty[] = [
  '미래사업',
  '혁신사업',
  '안정사업',
  '확장사업',
];

type FilterBarProps = {
  className?: string;
};

export function FilterBar({ className }: FilterBarProps) {
  return (
    <div className={cn('flex items-center gap-4 p-5', className)}>
      <div className="flex items-center gap-1">
        <FilterSIcon aria-hidden="true" className="size-4 text-gray-500" />
        <p className="text-body-5 text-gray-600">필터</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {PROPERTIES.map((property) => (
            <FilterChip key={property} property={property} defaultSelected />
          ))}
        </div>
        <button
          type="button"
          aria-label="LG 연관성 필터 안내"
          className="text-gray-500 hover:cursor-pointer"
        >
          <InfoIcon aria-hidden="true" className="size-5" />
        </button>
      </div>
    </div>
  );
}
