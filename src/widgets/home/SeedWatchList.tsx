import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { NextButton } from '@/components/NextButton';
import { SegmentedControl } from '@/components/SegmentedControl';
import { AnimatedContent } from '@/components/effects/AnimatedContent';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
import { useAuthStore } from '@/stores/authStore';
import type { BusinessDivision } from '@/types/businessDivision';
import { RankingListItem } from '@/widgets/home/RankingListItem';
import { SeedWatchListSkeleton } from '@/widgets/home/skeleton/SeedWatchListSkeleton';
import { cn } from '@/utils/cn';

const ITEM_DURATION = 0.5;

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
  const [hasSwitched, setHasSwitched] = useState(false);
  const navigate = useNavigate();
  const myBusinessDivision = useAuthStore(
    (state) => state.user?.businessDivision
  );
  const items = segment === 'left' ? myDivisionItems : allDivisionItems;
  // 마지막 항목이 다 나타나는 시점이 HOME_REVEAL_DURATION이 되도록 항목 간 간격을 역산한다
  const itemStagger =
    items.length > 1
      ? (HOME_REVEAL_DURATION - ITEM_DURATION) / (items.length - 1)
      : 0;

  const handleSegmentChange = (next: 'left' | 'right') => {
    setSegment(next);
    setHasSwitched(true);
  };

  const handleNextClick = () =>
    navigate({
      to: '/seed-pool',
      search: {
        cat: segment === 'left' ? (myBusinessDivision ?? undefined) : undefined,
      },
    });

  if (isLoading) {
    return <SeedWatchListSkeleton className={className} />;
  }

  return (
    <div
      className={cn(
        'flex w-109.5 min-w-0 flex-col rounded-[14px] bg-white px-6 py-5',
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
        <NextButton
          className="hover:cursor-pointer"
          onClick={handleNextClick}
        />
      </div>
      <div className="flex w-full flex-1 flex-col justify-start">
        {items.map((item, index) => (
          <AnimatedContent
            key={`${item.rank}-${item.title}-${item.businessDivision}`}
            className="min-w-0"
            duration={ITEM_DURATION}
            delay={index * itemStagger}
            disabled={hasSwitched}
          >
            <RankingListItem {...item} />
          </AnimatedContent>
        ))}
      </div>
    </div>
  );
}
