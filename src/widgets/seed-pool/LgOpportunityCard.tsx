import { formatScore } from '@/utils/formatNumber';
import { InformationCard } from './InformationCard';

export type LgOpportunitySummary = {
  score: number | null;
  technologyFit: number | null;
  customerChannelFit: number | null;
  portfolioFit: number | null;
};

type LgOpportunityCardProps = {
  lgOpportunity: LgOpportunitySummary;
  /** 주면 카드 헤더가 버튼이 되어 LG 기회도 상세 화면으로 이동할 수 있다 */
  onClick?: () => void;
  className?: string;
};

export function LgOpportunityCard({
  lgOpportunity,
  onClick,
  className,
}: LgOpportunityCardProps) {
  const items = [
    { label: '기술 접점', score: lgOpportunity.technologyFit },
    { label: '고객 · 채널 접점', score: lgOpportunity.customerChannelFit },
    { label: '포트폴리오 접점', score: lgOpportunity.portfolioFit },
  ];

  return (
    <InformationCard
      title="LG 기회도"
      score={formatScore(lgOpportunity.score)}
      onClick={onClick}
      className={className}
    >
      <div className="flex w-full items-start gap-2">
        {items.map(({ label, score }) => (
          <div
            key={label}
            className="bg-background-normal flex min-w-0 flex-1 flex-col justify-center gap-[3px] rounded px-4 py-3"
          >
            <span className="text-body-4 text-foreground-secondary-lighter">
              {label}
            </span>
            <span className="text-title-5 text-foreground-normal-lighter whitespace-nowrap">
              {formatScore(score)}
            </span>
          </div>
        ))}
      </div>
    </InformationCard>
  );
}
