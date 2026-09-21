import type { SeedWatchListItem } from '@/widgets/home/SeedWatchList';
import { SeedWatchList } from '@/widgets/home/SeedWatchList';

const MY_DIVISION_ITEMS: SeedWatchListItem[] = [
  {
    rank: 1,
    title: '반려동물 털 전용 캡슐 청소기',
    businessDivision: 'KITCHEN_SOLUTION',
    score: 96,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 2,
    title: '반려동물 털 전용 캡슐 청소기',
    businessDivision: 'BUILTIN_COOKING',
    score: 93,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 3,
    title: '반려동물 털 전용 캡슐 청소기',
    businessDivision: 'KITCHEN_SOLUTION',
    score: 72,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 4,
    title: '반려동물 털 전용 캡슐 청소기',
    businessDivision: 'BUILTIN_COOKING',
    score: 61,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
];

const ALL_DIVISION_ITEMS: SeedWatchListItem[] = [
  {
    rank: 1,
    title: '반려동물 전용 소형 공기청정기',
    businessDivision: 'LIVING_SOLUTION',
    score: 91,
    rankChangeDirection: 'down',
    rankChangeCount: 1,
  },
  {
    rank: 2,
    title: '반려동물 털 전용 캡슐 청소기',
    businessDivision: 'KITCHEN_SOLUTION',
    score: 88,
    rankChangeDirection: 'up',
    rankChangeCount: 3,
  },
];

export function SeedWatchListShowcase() {
  return (
    <SeedWatchList
      myDivisionItems={MY_DIVISION_ITEMS}
      allDivisionItems={ALL_DIVISION_ITEMS}
    />
  );
}
