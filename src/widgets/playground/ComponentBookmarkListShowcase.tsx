import { useState } from 'react';
import { ComponentBookmarkList } from '@/widgets/seed-pool/ComponentBookmarkList';
import type { BusinessDivision } from '@/types/businessDivision';

type BookmarkItem = {
  id: string;
  businessDivision: BusinessDivision;
  title: string;
  hashtags: string[];
  overallScore: number | null;
  assessmentNotice: string | null;
};

const initialItems: BookmarkItem[] = [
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
          businessDivision={item.businessDivision}
          title={item.title}
          hashtags={item.hashtags}
          overallScore={item.overallScore}
          assessmentNotice={item.assessmentNotice}
          bookmarked={bookmarkedIds.has(item.id)}
          onBookmarkClick={() => toggleBookmark(item.id)}
        />
      ))}
    </div>
  );
}
