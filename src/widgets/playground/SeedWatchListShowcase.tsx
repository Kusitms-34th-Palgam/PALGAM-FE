import type { SeedWatchListItem } from '@/widgets/home/SeedWatchList';
import { SeedWatchList } from '@/widgets/home/SeedWatchList';

const MY_DIVISION_ITEMS: SeedWatchListItem[] = [
  {
    rank: 1,
    title: '반려동물 털 전용 캡슐 청소기',
    property: 'FUTURE',
    score: 96,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 2,
    title: '반려동물 털 전용 캡슐 청소기',
    property: 'STABLE',
    score: 93,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 3,
    title: '반려동물 털 전용 캡슐 청소기',
    property: 'FUTURE',
    score: 72,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
  {
    rank: 4,
    title: '반려동물 털 전용 캡슐 청소기',
    property: 'STABLE',
    score: 61,
    rankChangeDirection: 'up',
    rankChangeCount: 2,
  },
];

const ALL_DIVISION_ITEMS: SeedWatchListItem[] = [
  {
    rank: 1,
    title: '반려동물 전용 소형 공기청정기',
    property: 'INNOVATION',
    score: 91,
    rankChangeDirection: 'down',
    rankChangeCount: 1,
  },
  {
    rank: 2,
    title: '반려동물 털 전용 캡슐 청소기',
    property: 'FUTURE',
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
