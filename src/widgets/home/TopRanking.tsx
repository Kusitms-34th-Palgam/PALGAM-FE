import { useState } from 'react';
import { SegmentedControl } from '@/components/SegmentedControl';
import { RankingBarItem } from '@/widgets/home/RankingBarItem';
import { TopRankingSkeleton } from '@/widgets/home/skeleton/TopRankingSkeleton';
import { cn } from '@/utils/cn';

const MAX_VISIBLE_ITEMS = 8;
const TOP_RANK_COUNT = 3;

export type TopRankingItem = {
  id: string;
  label: string;
  value: number;
  maxValue: number;
};

type TopRankingProps = {
  leftTabLabel: string;
  rightTabLabel: string;
  leftItems: TopRankingItem[];
  rightItems: TopRankingItem[];
  onItemClick?: (item: TopRankingItem) => void;
  isLoading?: boolean;
  className?: string;
};

export function TopRanking({
  leftTabLabel,
  rightTabLabel,
  leftItems,
  rightItems,
  onItemClick,
  isLoading = false,
  className,
}: TopRankingProps) {
  const [selectedTab, setSelectedTab] = useState<'left' | 'right'>('left');
  const items = (selectedTab === 'left' ? leftItems : rightItems).slice(
    0,
    MAX_VISIBLE_ITEMS
  );

  if (isLoading) {
    return <TopRankingSkeleton className={className} />;
  }

  return (
    <div
      className={cn(
        'bg-background-normal flex w-121 flex-col items-center justify-center rounded-[18px] px-6 py-5',
        className
      )}
    >
      <div className="flex w-full items-center justify-between">
        <div className="flex w-28 flex-col items-start gap-[5px]">
          <p className="text-title-1 text-foreground-normal w-full">
            주요 순위
          </p>
          <p className="text-body-3 text-foreground-tetiary w-full">
            클릭시 필터로 이동
          </p>
        </div>
        <SegmentedControl
          leftIcon={null}
          leftText={leftTabLabel}
          rightIcon={null}
          rightText={rightTabLabel}
          selected={selectedTab}
          onSelectedChange={setSelectedTab}
        />
      </div>
      <div className="flex w-full flex-1 flex-col items-start justify-end">
        {items.map((item, index) => (
          <RankingBarItem
            key={item.id}
            rank={index + 1}
            label={item.label}
            barItemProps={{
              value: item.value,
              maxValue: item.maxValue,
              rank: index < TOP_RANK_COUNT ? 'Top' : 'Default',
            }}
            onClick={onItemClick ? () => onItemClick(item) : undefined}
            className="w-full"
          />
        ))}
      </div>
    </div>
  );
}
