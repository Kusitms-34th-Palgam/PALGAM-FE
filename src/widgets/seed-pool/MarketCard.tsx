import DownIcon from '@/assets/icons/DownXS.svg?react';
import { Badge } from '@/components/Badge';
import type { MarketSize } from '@/types/blocks/blockDetail';
import { cn } from '@/utils/cn';
import { formatPercent } from '@/utils/formatNumber';
import { formatMarketSize } from './helpers';
import { InformationCard } from './InformationCard';

export type MarketSummary = {
  currentSize: MarketSize | null;
  /** 작년 대비 성장률(%). 부호로 ▲/▼를 정한다 */
  recentGrowth: number | null;
  forecastCagr: number | null;
  /** null이면 "미확인" 뱃지 */
  historicalCagr: number | null;
};

type MarketCardProps = {
  market: MarketSummary;
  className?: string;
};

export function MarketCard({ market, className }: MarketCardProps) {
  const { currentSize, recentGrowth, forecastCagr, historicalCagr } = market;
  const size = currentSize && formatMarketSize(currentSize);

  return (
    <InformationCard title="시장성" className={className}>
      <div className="flex h-28 w-full items-start gap-1.5">
        <div className="bg-background-normal flex h-full w-[199px] shrink-0 flex-col justify-center rounded-[10px] p-2.5">
          <p className="text-foreground-tetiary leading-xl text-[13px]">
            현재 시장 규모
          </p>
          <div className="flex h-18 w-full flex-col items-start justify-end gap-1">
            <p className="text-foreground-secondary flex items-end gap-0.5">
              {size ? (
                <>
                  {size.prefix && (
                    <span className="text-body-1">{size.prefix}</span>
                  )}
                  <span className="text-title-1">{size.amount}</span>
                  {size.suffix && (
                    <span className="text-body-1">{size.suffix}</span>
                  )}
                </>
              ) : (
                <span className="text-title-1">-</span>
              )}
            </p>
            {recentGrowth != null && (
              <p className="text-foreground-primary leading-xl flex items-center gap-1 text-[13px]">
                작년 대비
                <span className="flex items-center">
                  {formatPercent(Math.abs(recentGrowth))}
                  {recentGrowth !== 0 && (
                    <DownIcon
                      aria-hidden="true"
                      className={cn(
                        'size-3',
                        recentGrowth > 0 ? '-rotate-90' : 'rotate-90'
                      )}
                    />
                  )}
                </span>
              </p>
            )}
          </div>
        </div>
        <div className="flex h-full min-w-0 flex-1 flex-col justify-center gap-1.5">
          <div className="bg-background-normal flex w-full flex-col justify-center rounded-lg px-2.5 py-1.5">
            <div className="text-body-4 text-foreground-secondary flex items-center justify-between">
              <span>전망 CAGR</span>
              <span className="text-title-5">
                {forecastCagr == null ? '-' : formatPercent(forecastCagr, true)}
              </span>
            </div>
            <p className="text-body-5 text-foreground-tetiary">20-25년 기준</p>
          </div>
          <div className="bg-background-normal flex w-full flex-col justify-center rounded-lg px-2.5 py-1.5">
            <div className="text-body-4 text-foreground-secondary flex items-center justify-between">
              <span>과거 CAGR</span>
              {historicalCagr == null ? (
                <Badge size="S" tone="Light" color="Dark">
                  미확인
                </Badge>
              ) : (
                <span className="text-title-5">
                  {formatPercent(historicalCagr, true)}
                </span>
              )}
            </div>
            <p className="text-body-5 text-foreground-tetiary">25-30년 기준</p>
          </div>
        </div>
      </div>
    </InformationCard>
  );
}
