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
  bookmarked: boolean;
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
  // 수집 채널(naver_blog 등). sourceCounts와 다른 개념이라 서로 대체하지 않는다
  channels: string[];
  // 항상 5개 그룹을 모두 포함하며 0건도 count: 0으로 내려온다
  sourceCounts: CustomerEvidenceSourceCount[];
  // sourceCounts[].count의 합계
  totalEvidenceCount: number;
  evidence: CustomerEvidenceItem[];
};

export type CustomerEvidenceDisplayGroup =
  'COMMUNITY' | 'USER_REVIEW' | 'PRODUCT_ARTICLE' | 'TECHNICAL' | 'MARKET';

export type CustomerEvidenceSourceType =
  | 'COMMUNITY_POST'
  | 'QA_POST'
  | 'BLOG_POST'
  | 'BLOG_REVIEW'
  | 'MARKETPLACE_REVIEW'
  | 'VIDEO_REVIEW'
  | 'NEWS_ARTICLE'
  | 'OFFICIAL_PRODUCT'
  | 'RESEARCH_PAPER'
  | 'CODE_REPOSITORY'
  | 'PATENT'
  | 'MARKET_REPORT';

export type CustomerEvidenceSourceCount = {
  displayGroup: CustomerEvidenceDisplayGroup;
  // 커뮤니티, 사용 후기, 제품 기사, 기술 근거, 시장 자료
  label: string;
  // 중복 제거 후 THIRD_PARTY 근거 수
  count: number;
  sourceTypes: { sourceType: CustomerEvidenceSourceType; count: number }[];
};

export type CustomerEvidenceAxis = {
  name:
    '문제 경험' | '관심 신호' | '제품 등장' | '해결 가능성' | '구매·사용 행동';
  // 0.00~100.00 척도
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
  // legacy 스냅샷은 둘 다 null. displayGroup은 서버가 sourceType에서 매핑한다
  sourceType: CustomerEvidenceSourceType | null;
  displayGroup: CustomerEvidenceDisplayGroup | null;
};

export type BlockMarket = {
  score: number | null;
  name: string | null;
  // 지리적 범위: GLOBAL, DOMESTIC 등. scopeType(시드-시장 관계)과 다른 개념
  scope: string;
  // AI가 조사한 시장 taxonomy 원문
  taxonomy: string | null;
  // exact_product, product_family, parent_category 등
  mappingLevel: string | null;
  mappingRationale: string | null;
  scopeType: 'direct' | 'adjacent' | 'unresolved';
  // 일치하는 시장 / 인접 시장 참고 / 시장 범위 확인 중
  scopeLabel: string;
  researchStatus: 'complete' | 'partial' | 'failed';
  researchStatusReason: string | null;
  geography: string | null;
  // ISO-4217 코드
  currency: string | null;
  baseYear: number | null;
  contextMissingReason: string | null;
  previousSize: MarketSize | null;
  previousSizeMissingReason: string | null;
  currentSize: MarketSize | null;
  currentSizeMissingReason: string | null;
  historicalCagr: number | null;
  historicalCagrNote: string | null;
  // historicalCagr가 있을 때만 값이 있고 3 이상
  historicalCagrPeriodYears: number | null;
  recentGrowth: number | null;
  recentGrowthPeriod: string | null;
  recentGrowthMissingReason: string | null;
  forecastCagr: number | null;
  forecastCagrMissingReason: string | null;
  // 서버 계산: forecastCagr - recentGrowth. 둘 중 하나라도 없으면 null
  growthRateChangePp: number | null;
  growthTrend: MarketGrowthTrend | null;
  // 급가속, 가속, 유지, 둔화, 급둔화
  growthTrendLabel: string | null;
  // RECENT_GROWTH_MISSING, FORECAST_CAGR_MISSING, RECENT_AND_FORECAST_GROWTH_MISSING
  growthRateChangeUnavailableReason: string | null;
  series: MarketSize[];
  source: MarketSource | null;
  citations: MarketCitation[];
};

export type MarketGrowthTrend =
  | 'SHARPLY_ACCELERATING'
  | 'ACCELERATING'
  | 'STEADY'
  | 'DECELERATING'
  | 'SHARPLY_DECELERATING';

// 시장 규모 단위 — 'billion'(previousSize/currentSize)과 'USD_BILLION'(series)은 표기만 다를 뿐 같은 십억 달러 단위다
export type MarketSizeUnit = '억원' | 'billion' | 'USD_BILLION';

export type MarketSize = {
  year: number;
  value: number;
  unit: MarketSizeUnit;
};

export type MarketSource = {
  name: string | null;
  url: string | null;
};

export type MarketCitation = {
  citedFor:
    | 'SCOPE_MAPPING'
    | 'PREVIOUS_SIZE'
    | 'CURRENT_SIZE'
    | 'RECENT_GROWTH'
    | 'HISTORICAL_CAGR'
    | 'FORECAST_CAGR';
  sourceName: string;
  sourceUrl: string;
  citation: string;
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
  relatedProducts: LgRelatedItem[];
  relatedTechnologies: LgRelatedItem[];
  internalChecks: InternalCheck[] | null;
};

export type InternalCheck = {
  // TARGET_CUSTOMER, SALES_CHANNEL, COST_STRUCTURE, DEVELOPMENT_EFFORT, STRATEGIC_PRIORITY 등
  type: string;
  // 현재까지 확인된 값은 HOLD뿐이라 다른 값이 있는지는 미확인
  status: string;
  note: string | null;
};

// relatedProducts·relatedTechnologies가 공유하는 모양
export type LgRelatedItem = {
  name: string;
  // 현재까지 확인된 값은 CONFIRMED뿐이라 다른 값이 있는지는 미확인
  status: string;
  url: string | null;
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
