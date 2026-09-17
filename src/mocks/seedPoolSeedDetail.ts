import type { BlockDetail } from '@/types/blocks/blockDetail';

// 목 데이터 — API 계약(plan_spec §3) 확정 전까지 사용. 백엔드가 준 상세 응답 예시 1건을 그대로 쓴다.
// ponytail: 클릭한 블록과 무관하게 동일한 상세를 보여준다 — 예시가 하나뿐이라 매핑할 데이터가 없다.
// 실제 상세 API 연동 시 id로 조회하는 hooks/queries로 교체.
export const SEED_POOL_MOCK_BLOCK_DETAIL: BlockDetail = {
  id: 101,
  title: '로봇팔을 탑재한 로봇청소기 — Roborock Saros Z70',
  summary: '로봇팔로 물체를 옮기는 청소 기능을 조사한 후보입니다.',
  businessDivision: 'LIVING',
  megaTrends: [{ code: 'SMART_HOME', name: '스마트홈·자동화' }],
  relationType: 'INNOVATION',
  keywords: ['로봇청소기', '로봇팔', 'Saros Z70'],
  overallScore: 82,
  scoreStatus: 'SCORED',
  bookmarked: false,
  commentCount: 2,
  analysis: {
    id: 1101,
    version: 1,
    analyzedAt: '2026-09-12T13:15:06Z',
    overallScore: 82,
    scoreStatus: 'SCORED',
    axes: [
      {
        axis: 'PAIN',
        score: 3,
        status: 'SUPPORTED',
        rationale: '청소 전 물체를 치워야 하는 사용자의 불편을 해결합니다.',
      },
      {
        axis: 'ATTENTION',
        score: 4,
        status: 'SUPPORTED',
        rationale:
          '로봇청소기에 로봇팔 기능을 결합한 제품으로 관심도가 높습니다.',
      },
    ],
    lgConnection: {
      type: 'OPPORTUNITY',
      ownedTechnologies: ['히트펌프 저온건조 기술 (트롬 건조기 라인 적용 중)'],
      ownedProducts: ['없음. 신발 전용 소형 건조기 제품은 아직 없음'],
    },
    whyTrending: [
      {
        text: '러닝·아웃도어 인구 증가로 신발 관리 니즈가 확대.',
        sourceUrl: 'https://example.com/source-1',
      },
    ],
    competitorStartup: [
      {
        text: 'N사, UV 살균 기능 신발건조기 출시',
        sourceUrl: 'https://example.com/competitor-n',
      },
      {
        text: '스타트업 D, 신발 전용 미니 드라이 목표액 320% 달성',
        sourceUrl: 'https://example.com/startup-d',
      },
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
