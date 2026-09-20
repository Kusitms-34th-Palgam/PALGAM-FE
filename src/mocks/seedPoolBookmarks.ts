import type { BookmarkListResponse } from '@/types/bookmarks/bookmarks';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용. 백엔드가 준 북마크 목록 조회 응답 예시를 기반으로,
// 카드 UI 확인을 위해 businessDivision이 다른 항목 몇 개를 더했다.
// 프론트 형태로의 매핑은 여기서 하지 않는다 — helpers.ts의 toBookmarkListProps가 담당.
export const SEED_POOL_MOCK_BOOKMARKS: BookmarkListResponse['data'] = {
  items: [
    {
      id: 101,
      title: '1인 가구 반려동물 냄새 관리 제품 반복 구매',
      businessDivision: 'KITCHEN_SOLUTION',
      keywords: ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'],
      lgConnection: {
        type: 'OPPORTUNITY',
        ownedTechnologies: [
          '히트펌프 저온건조 기술 (트롬 건조기 라인 적용 중)',
        ],
        ownedProducts: ['없음. 신발 전용 소형 건조기 제품은 아직 없음'],
      },
    },
    {
      id: 102,
      title: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70',
      businessDivision: 'LIVING_SOLUTION',
      keywords: ['로봇청소기', '로봇팔', 'Saros Z70'],
      lgConnection: {
        type: 'OPPORTUNITY',
        ownedTechnologies: ['코드제로 M9 로봇팔 프로토타입 (연구 단계)'],
        ownedProducts: ['코드제로 M9 씽큐'],
      },
    },
    {
      id: 103,
      title: '와인셀러 온습도 원격 모니터링 구독 서비스',
      businessDivision: 'BUILTIN_COOKING',
      keywords: ['와인셀러', '원격 모니터링', '구독형 가전'],
      lgConnection: {
        type: 'OPPORTUNITY',
        ownedTechnologies: ['ThinQ 원격 온습도 센싱 기술 (기존 라인 적용 중)'],
        ownedProducts: ['시그니처 와인셀러'],
      },
    },
    {
      id: 104,
      title: '반려동물 전용 소형 공기청정기',
      businessDivision: 'COMPONENT_SOLUTION',
      keywords: ['펫가전', '소형 공기청정기'],
      lgConnection: {
        type: 'OPPORTUNITY',
        ownedTechnologies: ['소형 모터 기술'],
        ownedProducts: ['퓨리케어 미니'],
      },
    },
  ],
  totalCount: 2938,
};
