import { formatScore } from '@/utils/formatNumber';
import { InformationCard } from './InformationCard';

export type CustomerOpportunitySummary = {
  score: number | null;
  problemExperience: number | null;
  solvability: number | null;
  purchaseBehavior: number | null;
  interestSignal: number | null;
};

type CustomerOpportunityCardProps = {
  customerOpportunity: CustomerOpportunitySummary;
  className?: string;
};

export function CustomerOpportunityCard({
  customerOpportunity,
  className,
}: CustomerOpportunityCardProps) {
  const items = [
    { label: '문제 경험', score: customerOpportunity.problemExperience },
    { label: '해결 가능성', score: customerOpportunity.solvability },
    { label: '구매 · 사용 행동', score: customerOpportunity.purchaseBehavior },
    { label: '관심 신호', score: customerOpportunity.interestSignal },
  ];

  return (
    <InformationCard
      title="고객 기회"
      score={formatScore(customerOpportunity.score)}
      className={className}
    >
      <div className="grid w-full grid-cols-2 gap-2">
        {items.map(({ label, score }) => (
          <div
            key={label}
            className="bg-background-normal flex items-center gap-1 rounded p-3"
          >
            <span className="text-body-4 text-foreground-secondary-lighter min-w-0 flex-1">
              {label}
            </span>
            <span className="text-title-5 text-foreground-secondary whitespace-nowrap">
              {formatScore(score)}
            </span>
          </div>
        ))}
      </div>
    </InformationCard>
  );
}
