import { Badge } from '@/components/Badge';
import type { BlockMarket } from '@/types/blocks/blockDetail';
import { cn } from '@/utils/cn';

type MarketScopeSectionProps = {
  scopeType: BlockMarket['scopeType'];
  /** 서버가 내려주는 표시 문구 (일치하는 시장 / 인접 시장 참고 / 시장 범위 확인 중) */
  scopeLabel: string;
  geography: string | null;
  currency: string | null;
  baseYear: number | null;
};

// unresolved는 디자인이 없어 "미확인" 뱃지와 같은 회색 기본값을 쓴다
const SCOPE_BADGE_STYLES: Record<BlockMarket['scopeType'], string> = {
  direct: 'bg-background-green-lighter text-foreground-green',
  adjacent: 'bg-background-blue-lighter text-foreground-blue',
  unresolved: '',
};

export function MarketScopeSection({
  scopeType,
  scopeLabel,
  geography,
  currency,
  baseYear,
}: MarketScopeSectionProps) {
  const items = [
    { label: '지역', value: geography },
    { label: '통화', value: currency },
    { label: '기준연도', value: baseYear == null ? null : String(baseYear) },
  ];

  return (
    <div className="flex w-full flex-col gap-3">
      <div className="flex w-full items-center justify-between">
        <h3 className="text-title-2 text-foreground-normal">
          이 시드와의 시장 범위
        </h3>
        <Badge
          size="S"
          tone="Light"
          color="Dark"
          className={cn(
            'text-body-3 h-auto py-1',
            SCOPE_BADGE_STYLES[scopeType]
          )}
        >
          {scopeLabel}
        </Badge>
      </div>
      <div className="flex w-full gap-2.5">
        {items.map(({ label, value }) => (
          <div
            key={label}
            className="bg-background-secondary flex min-w-0 flex-1 flex-col rounded-lg p-3"
          >
            <p className="text-body-4 text-foreground-tetiary">{label}</p>
            <p className="text-body-2 text-foreground-secondary">
              {value ?? '-'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
