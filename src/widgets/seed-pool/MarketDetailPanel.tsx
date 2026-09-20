import ChevronLeftIcon from '@/assets/icons/ChevronLeftL.svg?react';
import CloseIcon from '@/assets/icons/CloseM.svg?react';
import { Badge } from '@/components/Badge';
import type { BlockMarket, MarketSize } from '@/types/blocks/blockDetail';
import { formatPercentPoint, formatScore } from '@/utils/formatNumber';
import { MarketMetrics, type MarketSummary } from './MarketMetrics';
import { MarketScopeSection } from './MarketScopeSection';
import { MarketSizeChart } from './MarketSizeChart';

// 시장성 상세 화면에만 필요한 값. 카드와 겹치는 값은 MarketSummary로 받는다
export type MarketDetail = {
  score: number | null;
  /** 급가속·가속·유지·둔화·급둔화. null이면 "미확인" 뱃지 */
  growthTrendLabel: string | null;
  /** 전망 CAGR − 최근 성장률(%p). null이면 "미확인" 뱃지 */
  growthRateChangePp: number | null;
  series: MarketSize[];
  scopeType: BlockMarket['scopeType'];
  scopeLabel: string;
  geography: string | null;
  currency: string | null;
  baseYear: number | null;
};

type MarketDetailPanelProps = {
  title: string;
  hashtags: string[];
  market: MarketSummary;
  detail: MarketDetail;
  onBack: () => void;
  onClose?: () => void;
};

const unknownBadge = (
  <Badge size="S" tone="Light" color="Dark">
    미확인
  </Badge>
);

const valueText = (text: string) => (
  <span className="text-title-5 text-foreground-secondary">{text}</span>
);

export function MarketDetailPanel({
  title,
  hashtags,
  market,
  detail,
  onBack,
  onClose,
}: MarketDetailPanelProps) {
  const { growthTrendLabel, growthRateChangePp } = detail;
  const growthItems = [
    {
      label: '성장 추이',
      content: growthTrendLabel ? valueText(growthTrendLabel) : unknownBadge,
    },
    {
      label: '성장률 변화',
      content:
        growthRateChangePp == null
          ? unknownBadge
          : valueText(
              [formatPercentPoint(growthRateChangePp), growthTrendLabel]
                .filter(Boolean)
                .join(' ')
            ),
    },
  ];

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="flex w-full items-center justify-between pb-3">
        <button
          type="button"
          onClick={onBack}
          className="text-title-3 text-foreground-secondary-lighter flex items-center gap-1 hover:cursor-pointer"
        >
          <ChevronLeftIcon aria-hidden="true" className="size-6" />
          시장성 상세
        </button>
        <button
          type="button"
          onClick={onClose}
          aria-label="닫기"
          className="text-foreground-secondary-lighter hover:cursor-pointer"
        >
          <CloseIcon aria-hidden="true" className="size-5" />
        </button>
      </div>
      <div className="flex w-full flex-col gap-3">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <div className="leading-xl flex flex-wrap items-center gap-1 text-[13px]">
              {hashtags.map((hashtag, index) => (
                <span
                  key={`${index}-${hashtag}`}
                  className="inline-flex items-center"
                >
                  <span className="text-foreground-tetiary">#</span>
                  <span className="text-foreground-secondary-lighter">
                    {hashtag}
                  </span>
                </span>
              ))}
            </div>
            <p className="text-title-1 text-foreground-normal">{title}</p>
          </div>
          <div className="flex shrink-0 flex-col items-end justify-center gap-1">
            <p className="text-body-4 text-foreground-secondary-lighter">
              부분 평가
            </p>
            <p className="text-heading-3 text-foreground-primary">
              {formatScore(detail.score)}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-2.5">
          <div className="bg-background-secondary w-full rounded-lg p-3">
            <MarketMetrics market={market} />
          </div>
          <div className="flex w-full items-start gap-2.5">
            {growthItems.map(({ label, content }) => (
              <div
                key={label}
                className="bg-background-secondary flex h-10.25 min-w-0 flex-1 items-center gap-2 rounded-lg px-3"
              >
                <p className="text-body-4 text-foreground-tetiary min-w-0 flex-1">
                  {label}
                </p>
                {content}
              </div>
            ))}
          </div>
        </div>
      </div>
      <MarketSizeChart
        series={detail.series}
        currentYear={market.currentSize?.year ?? null}
      />
      <MarketScopeSection
        scopeType={detail.scopeType}
        scopeLabel={detail.scopeLabel}
        geography={detail.geography}
        currency={detail.currency}
        baseYear={detail.baseYear}
      />
    </div>
  );
}
