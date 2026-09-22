import type { BlockDetailWithComments } from '@/types/blocks/blockDetail';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용. 백엔드가 준 상세 응답 예시 1건을 그대로 쓴다.
// ponytail: 클릭한 블록과 무관하게 동일한 상세를 보여준다 — 예시가 하나뿐이라 매핑할 데이터가 없다.
// 실제 상세 API 연동 시 id로 조회하는 hooks/queries로 교체.
export const SEED_POOL_MOCK_BLOCK_DETAIL: BlockDetailWithComments = {
  id: 101,
  bookmarked: false,
  name: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70',
  businessType: 'LIVING_SOLUTION',
  keywords: ['로봇청소기', '로봇팔', 'Saros Z70'],
  overall: {
    score: 70.67,
    status: 'READY',
    summary:
      '핵심 니즈와 시장 성장성이 우수하며 LG 제품 포트폴리오와의 연계 기회가 큼',
  },
  customerEvidence: {
    score: 70.0,
    axes: [
      {
        name: '문제 경험',
        score: 75,
        reason: '문턱 및 복잡한 장애물 환경에서의 흡입력 한계 불만',
        tone: 'POSITIVE',
      },
      {
        name: '관심 신호',
        score: 62.5,
        reason: '테크 미디어 및 얼리어답터 중심 바이럴 증가',
        tone: 'NEUTRAL',
      },
      {
        name: '제품 등장',
        score: 70,
        reason: '상용화된 로봇팔 하드웨어 결합 완성도 높음',
        tone: 'POSITIVE',
      },
      {
        name: '해결 가능성',
        score: 80,
        reason: 'AI 비전 기반 공간 인식 및 다관절 제어 적용',
        tone: 'POSITIVE',
      },
      {
        name: '구매·사용 행동',
        score: 50,
        reason: '사전 예약 및 커뮤니티 구매 의향 지표 양호',
        tone: 'NEUTRAL',
      },
    ],
    channels: ['naver_blog', 'youtube'],
    sourceCounts: [
      {
        displayGroup: 'COMMUNITY',
        label: '커뮤니티',
        count: 8,
        sourceTypes: [
          { sourceType: 'COMMUNITY_POST', count: 5 },
          { sourceType: 'QA_POST', count: 1 },
          { sourceType: 'BLOG_POST', count: 2 },
        ],
      },
      {
        displayGroup: 'USER_REVIEW',
        label: '사용 후기',
        count: 5,
        sourceTypes: [
          { sourceType: 'BLOG_REVIEW', count: 3 },
          { sourceType: 'MARKETPLACE_REVIEW', count: 1 },
          { sourceType: 'VIDEO_REVIEW', count: 1 },
        ],
      },
      {
        displayGroup: 'PRODUCT_ARTICLE',
        label: '제품 기사',
        count: 1,
        sourceTypes: [
          { sourceType: 'NEWS_ARTICLE', count: 1 },
          { sourceType: 'OFFICIAL_PRODUCT', count: 0 },
        ],
      },
      {
        displayGroup: 'TECHNICAL',
        label: '기술 근거',
        count: 0,
        sourceTypes: [
          { sourceType: 'RESEARCH_PAPER', count: 0 },
          { sourceType: 'CODE_REPOSITORY', count: 0 },
          { sourceType: 'PATENT', count: 0 },
        ],
      },
      {
        displayGroup: 'MARKET',
        label: '시장 자료',
        count: 0,
        sourceTypes: [{ sourceType: 'MARKET_REPORT', count: 0 }],
      },
    ],
    totalEvidenceCount: 3,
    evidence: [
      {
        title: 'Roborock 신제품 실사용 리뷰: 로봇팔이 실제로 해주는 일',
        date: '2026-09-01',
        summary:
          '바닥의 양말과 전선을 스스로 치우며 청소하는 기능에 대해 긍정적인 평가 확인',
        url: 'https://example.com/evidence/1',
        sourceType: 'VIDEO_REVIEW',
        displayGroup: 'USER_REVIEW',
      },
      {
        title: '로봇청소기 로봇팔, 실제로 쓸만한가요?',
        date: '2026-09-03',
        summary:
          '문턱 앞에서 멈추던 기존 로봇청소기와 달리 로봇팔로 장애물을 치우고 넘어간다는 사용 경험 공유',
        url: 'https://example.com/evidence/2',
        sourceType: 'COMMUNITY_POST',
        displayGroup: 'COMMUNITY',
      },
      {
        title: 'Roborock, 로봇팔 탑재 로봇청소기 Saros Z70 국내 출시',
        date: '2026-09-05',
        summary:
          '5축 로봇팔로 최대 300g 물체를 집어 옮기는 기능을 앞세운 신제품이 국내 시장에 출시',
        url: 'https://example.com/evidence/3',
        sourceType: 'NEWS_ARTICLE',
        displayGroup: 'PRODUCT_ARTICLE',
      },
    ],
  },
  market: {
    score: 77.5,
    name: '글로벌 스마트 홈 클리닝 로봇 시장',
    scope: 'GLOBAL',
    taxonomy: '가정용 서비스 로봇 > 로봇청소기',
    mappingLevel: 'product_family',
    mappingRationale:
      '로봇팔 탑재 청소기는 로봇청소기 상위 제품군 시장의 인접 제품군으로 분류했다.',
    scopeType: 'adjacent',
    scopeLabel: '인접 시장 참고',
    researchStatus: 'partial',
    researchStatusReason: '이전 시장 규모는 제한된 출처에서만 확인됐다.',
    geography: '글로벌',
    currency: 'USD',
    baseYear: 2025,
    contextMissingReason: null,
    previousSize: { year: 2022, value: 1.18, unit: 'billion' },
    previousSizeMissingReason: null,
    currentSize: { year: 2025, value: 1.5, unit: 'billion' },
    currentSizeMissingReason: null,
    historicalCagr: null,
    historicalCagrNote: '동일 범위의 3년 이상 실적 데이터가 없음',
    historicalCagrPeriodYears: null,
    recentGrowth: 12.5,
    recentGrowthPeriod: '2024-2025',
    recentGrowthMissingReason: null,
    forecastCagr: 18.2,
    forecastCagrMissingReason: null,
    growthRateChangePp: 5.7,
    growthTrend: 'SHARPLY_ACCELERATING',
    growthTrendLabel: '급가속',
    growthRateChangeUnavailableReason: null,
    series: [
      { year: 2022, value: 1.18, unit: 'USD_BILLION' },
      { year: 2024, value: 1.33, unit: 'USD_BILLION' },
      { year: 2025, value: 1.5, unit: 'USD_BILLION' },
      { year: 2028, value: 2.477, unit: 'USD_BILLION' },
    ],
    source: {
      name: '글로벌 마켓 리서치 2025',
      url: 'https://example.com/market/report',
    },
    citations: [
      {
        citedFor: 'SCOPE_MAPPING',
        sourceName: '글로벌 마켓 리서치 2025',
        sourceUrl: 'https://example.com/market/report',
        citation:
          '로봇청소기 시장은 가정용 서비스 로봇 시장의 주요 제품군으로 분류된다.',
      },
      {
        citedFor: 'CURRENT_SIZE',
        sourceName: '글로벌 마켓 리서치 2025',
        sourceUrl: 'https://example.com/market/report',
        citation:
          '2025년 글로벌 스마트 홈 클리닝 로봇 시장 규모는 15억 USD로 추정된다.',
      },
      {
        citedFor: 'RECENT_GROWTH',
        sourceName: '글로벌 마켓 리서치 2025',
        sourceUrl: 'https://example.com/market/report',
        citation: '2024년부터 2025년까지 시장은 12.5% 성장했다.',
      },
      {
        citedFor: 'FORECAST_CAGR',
        sourceName: '글로벌 마켓 리서치 2025',
        sourceUrl: 'https://example.com/market/report',
        citation: '향후 전망 기간의 연평균 성장률은 18.2%로 예상된다.',
      },
    ],
  },
  lgOpportunity: {
    score: 64.5,
    judgment: 'HIGH',
    technologyFit: 80.0,
    customerChannelFit: 75.0,
    portfolioFit: 70.0,
    business: '리빙솔루션',
    customerTask: '실내 바닥 정리 및 자율 위생 관리',
    productGap: '현 라인업 내 다관절 로봇팔 탑재 청소기 부재',
    competitorActivity: '글로벌 제조사 특허 출원 및 양산형 프로토타입 공개',
    relatedProducts: [
      { name: 'LG 코드제로 R9', status: 'CONFIRMED', url: null },
      { name: 'LG 클로이 홈', status: 'CONFIRMED', url: null },
    ],
    relatedTechnologies: [
      { name: '스마트 페어링', status: 'CONFIRMED', url: null },
      { name: '3D 듀얼아이 센서', status: 'CONFIRMED', url: null },
    ],
    internalChecks: [
      { type: 'TARGET_CUSTOMER', status: 'HOLD', note: null },
      { type: 'SALES_CHANNEL', status: 'HOLD', note: null },
      { type: 'COST_STRUCTURE', status: 'HOLD', note: null },
      { type: 'DEVELOPMENT_EFFORT', status: 'HOLD', note: null },
      { type: 'STRATEGIC_PRIORITY', status: 'HOLD', note: null },
    ],
  },
  comments: {
    totalCount: 2,
    items: [
      {
        id: 1,
        blockId: 101,
        blockTitle: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70',
        authorName: '이름1',
        content: '내용내용내용내용내용내용내용내용내용',
        createdAt: '2026-08-27',
        isDeletable: false,
      },
      {
        id: 2,
        blockId: 101,
        blockTitle: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70',
        authorName: '이름2',
        content: '저도 이 트렌드 관심 있게 보고 있었는데 좋은 후보네요.',
        createdAt: '2026-08-28',
        isDeletable: false,
      },
    ],
  },
};
