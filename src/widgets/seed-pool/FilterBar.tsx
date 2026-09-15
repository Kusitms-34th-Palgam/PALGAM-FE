import { useEffect, useState } from 'react';
import FilterSIcon from '@/assets/icons/FilterS.svg?react';
import InfoIcon from '@/assets/icons/InfoL.svg?react';
import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { cn } from '@/utils/cn';
import { FilterChip } from './FilterChip';

type FilterBarVariant = 'trendMap' | 'list';

// 트렌드맵: 내용만큼만 차지, gap-4(16px)·p-5(20px) 균등, 투명(캔버스가 비침).
// 리스트: 폭 전체로 늘어나고(justify-between으로 칩 묶음이 오른쪽 끝에 붙음),
const VARIANT_STYLE: Record<FilterBarVariant, string> = {
  trendMap: 'gap-4 p-5',
  list: 'justify-between px-5 pt-5 pb-3 bg-background-normal',
};

type FilterBarProps = {
  variant?: FilterBarVariant;
  /** 위치(absolute/left/right 등) — 생김새는 variant가, 배치는 className이 맡는다 */
  className?: string;
  /** 선택된(=화면에 보이는) property 목록이 바뀔 때마다 상위 컴포넌트에 알림 */
  onSelectedPropertiesChange?: (properties: SeedPoolProperty[]) => void;
};

export function FilterBar({
  variant = 'trendMap',
  className,
  onSelectedPropertiesChange,
}: FilterBarProps) {
  const [selected, setSelected] = useState<Set<SeedPoolProperty>>(
    () => new Set(SEED_POOL_PROPERTY_ORDER)
  );

  useEffect(() => {
    onSelectedPropertiesChange?.(Array.from(selected));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selected]);

  const toggle = (property: SeedPoolProperty, next: boolean) => {
    setSelected((prev) => {
      const updated = new Set(prev);
      if (next) updated.add(property);
      else updated.delete(property);
      return updated;
    });
  };

  return (
    <div className={cn('flex items-center', VARIANT_STYLE[variant], className)}>
      <div className="flex items-center gap-1">
        <FilterSIcon aria-hidden="true" className="size-4 text-gray-500" />
        <p className="text-body-5 text-gray-600">필터</p>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1">
          {SEED_POOL_PROPERTY_ORDER.map((property) => (
            <FilterChip
              key={property}
              property={property}
              defaultSelected
              onToggle={(next) => toggle(property, next)}
            />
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
