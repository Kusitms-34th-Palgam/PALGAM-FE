import type { BlockComment } from '@/types/comments/comments';
import type { BusinessDivision } from '@/types/businessDivision';

// 블록(트렌드 후보) 상세 조회(GET /blocks/:id) 응답. 트렌드 맵 상세 패널 외에 다른 화면에서도
// 재사용될 계약이라 전체를 선언하고, 각 화면은 필요한 필드만 골라 쓴다. 백엔드 도메인 명칭(block)에 맞춘다.
export type BlockDetailResponse = {
  success: boolean;
  data: BlockDetail;
};

export type BlockDetail = {
  id: number;
  title: string;
  summary: string;
  // ponytail: 백엔드 확인값은 'LIVING'뿐 — 나머지 코드는 BusinessDivision enum 값으로 가정. 협의 후 어긋나면 매핑 추가
  businessDivision: BusinessDivision;
  megaTrends: MegaTrend[];
  keywords: string[];
  overallScore: number;
  scoreStatus: string;
  bookmarked: boolean;
  commentCount: number;
  analysis: BlockAnalysis;
  comments: BlockComments;
};

export type MegaTrend = {
  code: string;
  name: string;
};

export type BlockAnalysis = {
  id: number;
  version: number;
  analyzedAt: string;
  overallScore: number;
  scoreStatus: string;
  axes: BlockAnalysisAxis[];
  lgConnection: LgConnection;
  whyTrending: AnalysisNote[];
  competitorStartup: AnalysisNote[];
};

// axis: 'PAIN' | 'ATTENTION' 외 값 미확인
export type BlockAnalysisAxis = {
  axis: string;
  score: number;
  status: string;
  rationale: string;
};

export type LgConnection = {
  // 확인된 값: 'OPPORTUNITY'뿐 — 반대(위기 등) 코드가 확정되면 union에 추가한다.
  type: 'OPPORTUNITY';
  ownedTechnologies: string[];
  ownedProducts: string[];
};

// whyTrending·competitorStartup이 공유하는 모양 (문장 + 출처 링크)
export type AnalysisNote = {
  text: string;
  sourceUrl: string;
};

export type BlockComments = {
  totalCount: number;
  items: BlockComment[];
};
