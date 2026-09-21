import { useState } from 'react';
import { BookmarkRightSidebar } from '@/widgets/seed-pool/BookmarkRightSidebar';
import type { BusinessDivision } from '@/types/businessDivision';

type BookmarkItem = {
  id: string;
  businessDivision: BusinessDivision;
  title: string;
  hashtags: string[];
  badgeText: string;
  technology: string;
  product: string;
};

const ITEMS: BookmarkItem[] = [
  {
    id: '1',
    businessDivision: 'KITCHEN_SOLUTION',
    title: '1인 가구 반려동물 냄새 관리 제품 반복 구매',
    hashtags: ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'],
    badgeText: '기회',
    technology: '히트펌프 저온건조 기술 (트롬 건조기 라인 적용 중)',
    product: '없음. 신발 전용 소형 건조기 제품은 아직 없음',
  },
  {
    id: '2',
    businessDivision: 'COMPONENT_SOLUTION',
    title: '반려동물 전용 소형 공기청정기',
    hashtags: ['펫가전'],
    badgeText: '위협',
    technology: '소형 모터 기술',
    product: '퓨리케어 미니',
  },
];

export function BookmarkRightSidebarShowcase() {
  const [bookmarkedIds, setBookmarkedIds] = useState(
    new Set(ITEMS.map(({ id }) => id))
  );
  const [searchValue, setSearchValue] = useState('');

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

  const bookmarks = ITEMS.map((item) => ({
    ...item,
    bookmarked: bookmarkedIds.has(item.id),
    onBookmarkClick: () => toggleBookmark(item.id),
  }));

  return (
    <div className="flex flex-wrap items-start gap-6">
      <BookmarkRightSidebar
        viewType="trendMap"
        bookmarks={bookmarks}
        searchValue={searchValue}
        onSearchChange={setSearchValue}
      />
      <div className="h-[950px] w-[375px]">
        <BookmarkRightSidebar
          viewType="list"
          bookmarks={bookmarks}
          searchValue={searchValue}
          onSearchChange={setSearchValue}
        />
      </div>
    </div>
  );
}
