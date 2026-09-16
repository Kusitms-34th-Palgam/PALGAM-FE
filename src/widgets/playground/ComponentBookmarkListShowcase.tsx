import { useState } from 'react';
import { ComponentBookmarkList } from '@/widgets/seed-pool/ComponentBookmarkList';
import type { SeedPoolProperty } from '@/types/seed-pool/property';

type BookmarkItem = {
  id: string;
  property: SeedPoolProperty;
  title: string;
  hashtags: string[];
  badgeText: string;
  technology: string;
  product: string;
};

const initialItems: BookmarkItem[] = [
  {
    id: '1',
    property: 'FUTURE',
    title: '1인 가구 반려동물 냄새 관리 제품 반복 구매',
    hashtags: ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'],
    badgeText: '기회',
    technology: '히트펌프 저온건조 기술 (트롬 건조기 라인 적용 중)',
    product: '없음. 신발 전용 소형 건조기 제품은 아직 없음',
  },
  {
    id: '2',
    property: 'EXPANSION',
    title: '반려동물 전용 소형 공기청정기',
    hashtags: ['펫가전'],
    badgeText: '위협',
    technology: '소형 모터 기술',
    product: '퓨리케어 미니',
  },
];

export function ComponentBookmarkListShowcase() {
  const [bookmarkedIds, setBookmarkedIds] = useState(
    new Set(initialItems.map(({ id }) => id))
  );

  const toggleBookmark = (id: string) => {
    setBookmarkedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="flex w-114.5 flex-col">
      {initialItems.map((item) => (
        <ComponentBookmarkList
          key={item.id}
          property={item.property}
          title={item.title}
          hashtags={item.hashtags}
          sourceUrl="https://example.com"
          badgeText={item.badgeText}
          technology={item.technology}
          product={item.product}
          bookmarked={bookmarkedIds.has(item.id)}
          onBookmarkClick={() => toggleBookmark(item.id)}
        />
      ))}
    </div>
  );
}
