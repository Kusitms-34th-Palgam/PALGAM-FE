import { BUSINESS_DIVISION_ORDER } from '@/constants/businessDivisionStyle';
import { ViewCardRightSidebar } from '@/widgets/seed-pool/ViewCardRightSidebar';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];

const SAMPLE_ITEMS = BUSINESS_DIVISION_ORDER.map((businessDivision, index) => ({
  id: String(index),
  businessDivision,
  title: '1인 가구 소형 식기세척기 반복 검색 및 구매 전환',
  score: 82,
  hashtags: HASHTAGS,
  date: '2026-08-27',
}));

export function ViewCardRightSidebarShowcase() {
  return (
    <div className="flex flex-wrap items-start gap-6">
      <ViewCardRightSidebar viewType="trendMap" items={SAMPLE_ITEMS} />
      <div className="h-[600px] w-[474px]">
        <ViewCardRightSidebar viewType="list" items={SAMPLE_ITEMS} />
      </div>
    </div>
  );
}
