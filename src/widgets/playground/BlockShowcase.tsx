import { useState } from 'react';
import type { BusinessDivision } from '@/types/businessDivision';
import { Block } from '@/widgets/seed-pool/Block';

const properties: BusinessDivision[] = [
  'KITCHEN_SOLUTION',
  'LIVING_SOLUTION',
  'BUILTIN_COOKING',
  'COMPONENT_SOLUTION',
];
const sizes = ['xs', 's', 'm', 'l', 'xl'] as const;
const views = ['default', 'selected', 'checked'] as const;

type View = (typeof views)[number];

const buttonClass =
  'border-border-tetiary text-caption-1 rounded border px-2 py-1';
const activeClass = 'bg-background-secondary-darker';

export function BlockShowcase() {
  const [businessDivision, setProperty] =
    useState<BusinessDivision>('KITCHEN_SOLUTION');
  const [view, setView] = useState<View>('default');

  const rows = [
    {
      label: '사업부',
      options: properties,
      value: businessDivision,
      set: setProperty,
    },
    { label: '상태', options: views, value: view, set: setView },
  ] as const;

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center gap-2">
            <span className="text-body-4 w-12">{row.label}</span>
            {row.options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => row.set(option as never)}
                className={`${buttonClass} ${option === row.value ? activeClass : ''}`}
              >
                {option}
              </button>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-end gap-4">
        {sizes.map((size) => (
          <Block
            key={size}
            businessDivision={businessDivision}
            size={size}
            score={96}
            product="건조기"
            item="유아용품(젖병·장난감) 살균건조기"
            selected={view === 'selected'}
            checked={view === 'checked'}
          />
        ))}
      </div>
    </div>
  );
}
