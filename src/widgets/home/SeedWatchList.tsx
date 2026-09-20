import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { NextButton } from '@/components/NextButton';
import { SegmentedControl } from '@/components/SegmentedControl';
import { AnimatedContent } from '@/components/effects/AnimatedContent';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import { RankingListItem } from '@/widgets/home/RankingListItem';
import { SeedWatchListSkeleton } from '@/widgets/home/skeleton/SeedWatchListSkeleton';
import { cn } from '@/utils/cn';

const ITEM_STAGGER = 0.4;

export type SeedWatchListItem = {
  rank: number;
  title: string;
  property: SeedPoolProperty;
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
  const [hasSwitched, setHasSwitched] = useState(false);
  const navigate = useNavigate();
  const items = segment === 'left' ? myDivisionItems : allDivisionItems;

  const handleSegmentChange = (next: 'left' | 'right') => {
    setSegment(next);
    setHasSwitched(true);
  };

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
          onSelectedChange={handleSegmentChange}
        />
        <NextButton onClick={() => navigate({ to: '/seed-pool' })} />
      </div>
      <div className="flex w-full flex-1 flex-col">
        {items.map((item, index) => (
          <AnimatedContent
            key={`${item.rank}-${item.title}-${item.property}`}
            delay={index * ITEM_STAGGER}
            disabled={hasSwitched}
          >
            <RankingListItem {...item} />
          </AnimatedContent>
        ))}
      </div>
    </div>
  );
}
