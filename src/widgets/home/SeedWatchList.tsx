import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { NextButton } from '@/components/NextButton';
import { SegmentedControl } from '@/components/SegmentedControl';
import type { BusinessDivision } from '@/types/businessDivision';
import { RankingListItem } from '@/widgets/home/RankingListItem';
import { SeedWatchListSkeleton } from '@/widgets/home/skeleton/SeedWatchListSkeleton';
import { cn } from '@/utils/cn';

export type SeedWatchListItem = {
  rank: number;
  title: string;
  businessDivision: BusinessDivision;
  score: number;
  rankChangeDirection?: 'up' | 'down' | 'none';
  rankChangeCount: number;
};

export type SeedWatchListProps = {
  myDivisionItems: SeedWatchListItem[];
  allDivisionItems: SeedWatchListItem[];
  isLoading?: boolean;
  className?: string;
};

export function SeedWatchList({
  myDivisionItems,
  allDivisionItems,
  isLoading = false,
  className,
}: SeedWatchListProps) {
  const [segment, setSegment] = useState<'left' | 'right'>('left');
  const navigate = useNavigate();
  const items = segment === 'left' ? myDivisionItems : allDivisionItems;

  if (isLoading) {
    return <SeedWatchListSkeleton className={className} />;
  }

  return (
    <div
      className={cn(
        'flex w-109.5 flex-col rounded-[14px] bg-white px-6 py-5',
        className
      )}
    >
      <div className="flex w-full items-center gap-4">
        <p className="text-title-1 text-foreground-secondary flex-1">
          주목할 시드
        </p>
        <SegmentedControl
          leftIcon={undefined}
          leftText="내 사업부"
          rightIcon={undefined}
          rightText="전체 사업부"
          selected={segment}
          onSelectedChange={setSegment}
        />
        <NextButton onClick={() => navigate({ to: '/seed-pool' })} />
      </div>
      <div className="flex w-full flex-1 flex-col">
        {items.map((item) => (
          <RankingListItem
            key={`${item.rank}-${item.title}-${item.businessDivision}`}
            {...item}
          />
        ))}
      </div>
    </div>
  );
}
