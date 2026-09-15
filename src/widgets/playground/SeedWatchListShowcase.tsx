import { SeedWatchList } from '@/widgets/home/SeedWatchList';

export function SeedWatchListShowcase() {
  return (
    <SeedWatchList
      items={[
        {
          rank: 1,
          title: '반려동물 털 전용 캡슐 청소기',
          property: '미래사업',
          score: 96,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        },
        {
          rank: 2,
          title: '반려동물 털 전용 캡슐 청소기',
          property: '안정사업',
          score: 93,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        },
        {
          rank: 3,
          title: '반려동물 털 전용 캡슐 청소기',
          property: '미래사업',
          score: 72,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        },
        {
          rank: 4,
          title: '반려동물 털 전용 캡슐 청소기',
          property: '안정사업',
          score: 61,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        },
      ]}
    />
  );
}
