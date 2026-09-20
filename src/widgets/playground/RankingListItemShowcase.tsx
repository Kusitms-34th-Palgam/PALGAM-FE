import { useState } from 'react';
import type { BusinessDivision } from '@/types/businessDivision';
import { RankingListItem } from '@/widgets/home/RankingListItem';

const ITEMS: {
  rank: number;
  title: string;
  businessDivision: BusinessDivision;
  score: number;
  rankChangeDirection: 'up' | 'down' | 'none';
  rankChangeCount: number;
}[] = [
  {
    rank: 1,
    title: '반려동물 털 전용 캡슐 청소기',
    businessDivision: 'KITCHEN_SOLUTION',
    score: 125,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 2,
    title: '실내 공기질 자동 제어 환기 시스템',
    businessDivision: 'LIVING_SOLUTION',
    score: 98,
    rankChangeDirection: 'down',
    rankChangeCount: 1,
  },
  {
    rank: 3,
    title: '자동 온도 조절 스마트 매트리스',
    businessDivision: 'BUILTIN_COOKING',
    score: 77,
    rankChangeDirection: 'none',
    rankChangeCount: 0,
  },
];

export function RankingListItemShowcase() {
  const [selectedRank, setSelectedRank] = useState<number | null>(null);

  return (
    <div className="flex w-full max-w-3xl flex-col gap-2">
      {ITEMS.map((item) => (
        <RankingListItem
          key={item.rank}
          {...item}
          selected={selectedRank === item.rank}
          onClick={() =>
            setSelectedRank((prev) => (prev === item.rank ? null : item.rank))
          }
        />
      ))}
    </div>
  );
}
