import type { RecentViewListResponse } from '@/types/users/recentViews';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용. 백엔드가 준 최근 본 목록 조회 응답 예시를 기반으로,
// 카드 UI 확인을 위해 businessDivision이 다른 항목 몇 개를 더했다.
// 프론트 형태로의 매핑은 여기서 하지 않는다 — helpers.ts의 toRecentViewListProps가 담당.
export const SEED_POOL_MOCK_RECENT_VIEWS: RecentViewListResponse['data'] = [
  {
    blockId: 101,
    title: '1인 가구 소형 식기세척기 반복 검색 및 구매 전환',
    businessDivision: 'COMPONENT_SOLUTION',
    overallScore: 82,
    keywords: ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'],
    isBookmarked: false,
    viewedAt: '2026-08-27',
  },
  {
    blockId: 102,
    title: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70',
    businessDivision: 'KITCHEN_SOLUTION',
    overallScore: 91,
    keywords: ['로봇청소기', '로봇팔', 'Saros Z70'],
    isBookmarked: true,
    viewedAt: '2026-08-26',
  },
  {
    blockId: 103,
    title: '와인셀러 온습도 원격 모니터링 구독 서비스',
    businessDivision: 'BUILTIN_COOKING',
    overallScore: 76,
    keywords: ['와인셀러', '원격 모니터링', '구독형 가전'],
    isBookmarked: false,
    viewedAt: '2026-08-25',
  },
  {
    blockId: 104,
    title: '반려동물 전용 소형 공기청정기',
    businessDivision: 'LIVING_SOLUTION',
    overallScore: 88,
    keywords: ['펫가전', '소형 공기청정기'],
    isBookmarked: false,
    viewedAt: '2026-08-24',
  },
];
