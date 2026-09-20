import type { BlockComment } from '@/types/comments/comments';
import type { BusinessDivision } from '@/types/businessDivision';

// 블록(트렌드 후보) 상세 조회 응답. 댓글은 별도 API라 포함하지 않는다.
// 트렌드 맵 상세 패널 외에 다른 화면에서도 재사용될 계약이라 전체를 선언하고,
// 각 화면은 필요한 필드만 골라 쓴다. 백엔드 도메인 명칭(block)에 맞춘다.
export type BlockDetailResponse = {
  success: boolean;
  data: BlockDetail;
};

export type BlockDetail = {
  id: number;
  name: string;
  businessType: BusinessDivision;
  keywords: string[];
  overall: BlockOverall;
  // 아래 세 평가는 데이터 부재 시 null
  customerEvidence: CustomerEvidence | null;
  market: BlockMarket | null;
  lgOpportunity: LgOpportunity | null;
};

// 댓글 API가 분리되기 전까지 목 데이터가 상세와 댓글을 한 객체로 들고 있다 — 실제 연동 시 제거
export type BlockDetailWithComments = BlockDetail & {
  comments: BlockComments;
};

export type BlockOverall = {
  score: number | null;
  status: 'PENDING' | 'PARTIAL' | 'READY' | 'NOT_COMPARABLE';
  summary: string | null;
};

export type CustomerEvidence = {
  score: number | null;
  axes: CustomerEvidenceAxis[];
  channels: string[];
  evidence: CustomerEvidenceItem[];
};

export type CustomerEvidenceAxis = {
  name: 'PAIN' | 'ATTENTION' | 'PRODUCT' | 'TECHNOLOGY' | 'COMMITMENT';
  // 1.0~5.0 척도
  score: number | null;
  reason: string | null;
  // POSITIVE, NEUTRAL, NEGATIVE 등
  tone: string;
};

export type CustomerEvidenceItem = {
  title: string;
  date: string | null;
  summary: string | null;
  url: string | null;
};

export type BlockMarket = {
  score: number | null;
  name: string | null;
  // GLOBAL, DOMESTIC 등
  scope: string;
  currentSize: MarketSize | null;
  historicalCagr: number | null;
  historicalCagrNote: string | null;
  recentGrowth: number | null;
  recentGrowthPeriod: string | null;
  forecastCagr: number | null;
  series: MarketSize[];
  source: MarketSource | null;
};

// 시장 규모 단위 — 백엔드가 내려주는 두 종류
export type MarketSizeUnit = '억원' | '백만달러';

export type MarketSize = {
  year: number;
  value: number;
  unit: MarketSizeUnit;
};

export type MarketSource = {
  name: string | null;
  url: string | null;
};

export type LgOpportunity = {
  score: number | null;
  // HIGH, MEDIUM, LOW, EXPLORE 등
  judgment: string;
  technologyFit: number | null;
  customerChannelFit: number | null;
  portfolioFit: number | null;
  business: string | null;
  customerTask: string | null;
  productGap: string | null;
  competitorActivity: string | null;
  relatedProducts: string[];
  relatedTechnologies: string[];
  internalChecks: Record<string, unknown> | null;
};

export type MegaTrend = {
  code: string;
  name: string;
};

export type LgConnection = {
  // 확인된 값: 'OPPORTUNITY'뿐 — 반대(위기 등) 코드가 확정되면 union에 추가한다.
  type: 'OPPORTUNITY';
  ownedTechnologies: string[];
  ownedProducts: string[];
};

export type BlockComments = {
  totalCount: number;
  items: BlockComment[];
};
