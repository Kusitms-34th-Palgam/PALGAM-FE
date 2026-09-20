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
  className?: string;
};

export function LgOpportunityCard({
  lgOpportunity,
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
