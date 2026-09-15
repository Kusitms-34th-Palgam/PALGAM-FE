import { useState } from 'react';
import { RankingBarItem } from '@/widgets/home/RankingBarItem';

const ITEMS: {
  rank: number;
  label: string;
  value: number;
  barRank: 'Top' | 'Default';
}[] = [
  { rank: 1, label: '건조기', value: 20, barRank: 'Top' },
  { rank: 2, label: '건조기', value: 20, barRank: 'Default' },
];

export function RankingBarItemShowcase() {
  const [selectedRank, setSelectedRank] = useState<number | null>(null);

  return (
    <div className="flex w-full max-w-md flex-col gap-2">
      {ITEMS.map((item) => (
        <RankingBarItem
          key={item.rank}
          rank={item.rank}
          label={item.label}
          barItemProps={{
            value: item.value,
            maxValue: 100,
            rank: item.barRank,
          }}
          selected={selectedRank === item.rank}
          onClick={() =>
            setSelectedRank((prev) => (prev === item.rank ? null : item.rank))
          }
        />
      ))}
    </div>
  );
}
