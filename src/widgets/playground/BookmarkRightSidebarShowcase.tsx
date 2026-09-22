import { useState } from 'react';
import { BookmarkRightSidebar } from '@/widgets/seed-pool/BookmarkRightSidebar';
import type { BusinessDivision } from '@/types/businessDivision';

type BookmarkItem = {
  id: string;
  businessDivision: BusinessDivision;
  title: string;
  hashtags: string[];
  overallScore: number | null;
  assessmentNotice: string | null;
};

const ITEMS: BookmarkItem[] = [
  {
    id: '1',
    businessDivision: 'KITCHEN_SOLUTION',
    title: '1인 가구 반려동물 냄새 관리 제품 반복 구매',
    hashtags: ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'],
    overallScore: 48.29,
    assessmentNotice:
      '기존 스티머의 불편과 흡착 기능의 효용은 확인됐지만 구매 행동은 추가 검증이 필요합니다.',
  },
  {
    id: '2',
    businessDivision: 'COMPONENT_SOLUTION',
    title: '반려동물 전용 소형 공기청정기',
    hashtags: ['펫가전'],
    overallScore: null,
    assessmentNotice: null,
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
