import { InformationCard } from './InformationCard';
import { MarketMetrics, type MarketSummary } from './MarketMetrics';

export type { MarketSummary };

type MarketCardProps = {
  market: MarketSummary;
  /** 주면 카드 헤더가 눌러서 시장성 상세로 이동하는 버튼이 된다 */
  onClick?: () => void;
  className?: string;
};

export function MarketCard({ market, onClick, className }: MarketCardProps) {
  return (
    <InformationCard title="시장성" onClick={onClick} className={className}>
      <MarketMetrics market={market} />
    </InformationCard>
  );
}
