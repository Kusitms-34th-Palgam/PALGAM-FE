import type { BlockDetailWithComments } from '@/types/blocks/blockDetail';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용. 백엔드가 준 상세 응답 예시 1건을 그대로 쓴다.
// ponytail: 클릭한 블록과 무관하게 동일한 상세를 보여준다 — 예시가 하나뿐이라 매핑할 데이터가 없다.
// 실제 상세 API 연동 시 id로 조회하는 hooks/queries로 교체.
export const SEED_POOL_MOCK_BLOCK_DETAIL: BlockDetailWithComments = {
  id: 101,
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
        name: 'PAIN',
        score: 4.0,
        reason: '문턱 및 복잡한 장애물 환경에서의 흡입력 한계 불만',
        tone: 'POSITIVE',
      },
      {
        name: 'ATTENTION',
        score: 3.5,
        reason: '테크 미디어 및 얼리어답터 중심 바이럴 증가',
        tone: 'NEUTRAL',
      },
      {
        name: 'PRODUCT',
        score: 3.8,
        reason: '상용화된 로봇팔 하드웨어 결합 완성도 높음',
        tone: 'POSITIVE',
      },
      {
        name: 'TECHNOLOGY',
        score: 4.2,
        reason: 'AI 비전 기반 공간 인식 및 다관절 제어 적용',
        tone: 'POSITIVE',
      },
      {
        name: 'COMMITMENT',
        score: 3.0,
        reason: '사전 예약 및 커뮤니티 구매 의향 지표 양호',
        tone: 'NEUTRAL',
      },
    ],
    channels: ['naver_blog', 'youtube'],
    evidence: [
      {
        title: 'Roborock 신제품 실사용 리뷰: 로봇팔이 실제로 해주는 일',
        date: '2026-09-01',
        summary:
          '바닥의 양말과 전선을 스스로 치우며 청소하는 기능에 대해 긍정적인 평가 확인',
        url: 'https://example.com/evidence/1',
      },
    ],
  },
  market: {
    score: 77.5,
    name: '글로벌 스마트 홈 클리닝 로봇 시장',
    scope: 'GLOBAL',
    currentSize: { year: 2025, value: 1500.0, unit: '억원' },
    historicalCagr: null,
    historicalCagrNote: '비교 가능한 과거 데이터 없음',
    recentGrowth: 12.5,
    recentGrowthPeriod: '2024-2025',
    forecastCagr: 18.2,
    series: [
      { year: 2024, value: 1330.0, unit: '억원' },
      { year: 2025, value: 1500.0, unit: '억원' },
    ],
    source: {
      name: '글로벌 마켓 리서치 2025',
      url: 'https://example.com/market/report',
    },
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
    relatedProducts: ['LG 코드제로 R9', 'LG 클로이 홈'],
    relatedTechnologies: ['스마트 페어링', '3D 듀얼아이 센서'],
    internalChecks: { competitorComparison: 'COMPLETE' },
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
