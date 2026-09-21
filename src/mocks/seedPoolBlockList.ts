import type { BlockListItem } from '@/types/blocks/blocks';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용.
// ponytail: 목 데이터 직접 import — API 계약 확정 시 hooks/queries로 교체.
// businessDivision은 백엔드에서 확인된 값이 'LIVING'(→ LIVING_SOLUTION)뿐이라 전 항목 동일
// (SEED_POOL_MOCK_BLOCK_DETAIL과 같은 제약, 새로 생긴 문제 아님).

const THEMES = [
  '1인 가구 맞춤',
  '펫케어 특화',
  '초고속 살균',
  '친환경 절전',
  'AI 자동 진단',
  '시니어 안심',
  '캠핑 휴대용',
  '올인원 멀티',
];

const PRODUCTS = ['식기세척기', '로봇청소기', '건조기', '공기청정기'];

const KEYWORD_POOL = [
  'UV살균',
  '소형 송풍 모듈',
  '히트펌프 저온건조',
  'AI 센서',
  '저소음 설계',
  '구독형 렌탈',
  '모듈형 확장',
  '자가 세척',
];

const TOTAL = 32;

// analyzedAt은 백엔드 응답 예시 하나뿐이라 순서·간격에 의미를 지어내지 않고 전 항목 동일하게 둔다
// (SEED_POOL_MOCK_BLOCK_DETAIL과 같은 이유).
const ANALYZED_AT = '2026-09-14T03:30:00Z';

export const SEED_POOL_MOCK_BLOCK_LIST: BlockListItem[] = Array.from(
  { length: TOTAL },
  (_, index) => {
    // index % PRODUCTS.length만으로 theme까지 순환하면 LCM(8,4)=8마다 같은 조합이 반복돼
    // 제목이 중복된다 — product 순환마다 theme을 한 칸씩 밀어 32개 조합이 모두 겹치지 않게 한다.
    const theme = THEMES[Math.floor(index / PRODUCTS.length) % THEMES.length];
    const product = PRODUCTS[index % PRODUCTS.length];

    return {
      id: 101 + index,
      title: `${theme} ${product} 반복 검색 및 구매 전환`,
      summary: `${theme} ${product} 관련 검색·구매 트렌드를 조사한 후보입니다.`,
      businessDivision: 'LIVING_SOLUTION',
      megaTrends: [{ code: 'SMART_HOME', name: '스마트홈·자동화' }],
      keywords: [
        KEYWORD_POOL[index % KEYWORD_POOL.length],
        KEYWORD_POOL[(index + 1) % KEYWORD_POOL.length],
        KEYWORD_POOL[(index + 2) % KEYWORD_POOL.length],
      ],
      overallScore: Math.max(95 - index * 2, 30),
      relationType: null,
      coverage: 1,
      scoreStatus: 'READY',
      bookmarked: false,
      commentCount: 0,
      analyzedAt: ANALYZED_AT,
    };
  }
);
