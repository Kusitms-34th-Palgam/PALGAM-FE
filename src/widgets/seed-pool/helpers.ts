import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import type { EvidenceSourceType } from '@/constants/evidenceSourceType';
import { LG_CONNECTION_TYPE_TO_LABEL } from '@/constants/seedLgConnectionType';
import type { BusinessDivision } from '@/types/businessDivision';
import type { Seed } from '@/types/seed-pool/seed';
import type {
  BlockDetail,
  CustomerEvidence,
  CustomerEvidenceAxis,
  CustomerEvidenceDisplayGroup,
  MarketSize,
} from '@/types/blocks/blockDetail';
import type { BlockListItem } from '@/types/blocks/blocks';
import type { Bookmark } from '@/types/bookmarks/bookmarks';
import type { Megatrend } from '@/types/megatrend/megatrend';
import type { BlockComment } from '@/types/comments/comments';
import type { RecentView } from '@/types/users/recentViews';
import { formatDate } from '@/utils/formatDate';
import type { CustomerOpportunityDetail } from './CustomerOpportunityDetailPanel';
import type { CommentItem } from './ModalComment';
import type { SelectedBlockItem } from './positioning/PositioningMapLeftSidebar';

export type BusinessView = {
  unit: SeedPoolCategory;
  seeds: Seed[];
};

// 사이드바 선택 → 사업부 뷰. 선택이 없으면 null(전체 트렌드). 사업부는 단일 선택이 보장된다.
export function resolveBusinessView(
  selectedIds: string[],
  seeds: Seed[]
): BusinessView | null {
  if (selectedIds.length === 0) return null;
  const selected = new Set(selectedIds);

  const unit = SEED_POOL_CATEGORIES.find((category) =>
    selected.has(category.id)
  );
  if (!unit) return null;

  return {
    unit,
    seeds: seeds.filter((seed) => seed.businessDivision === unit.id),
  };
}

// 시장 규모를 화면 표기 조각으로 나눈다. 억원 → 1500 + 억원, USD_MILLION → $ + 2.4B(1000 미만은 850M)
// ponytail: USD_MILLION 값이 1,000,000(=1T) 이상이어도 B로 표기한다 — 그 규모가 나오면 T 단위를 추가
export function formatMarketSize({
  value,
  unit,
}: Pick<MarketSize, 'value' | 'unit'>): {
  prefix?: string;
  amount: string;
  suffix?: string;
} {
  if (unit === '억원') return { amount: String(value), suffix: unit };
  return {
    prefix: '$',
    amount:
      value >= 1000 ? `${Number((value / 1000).toFixed(1))}B` : `${value}M`,
  };
}

// 고객 근거 축 점수(1.0~5.0)를 화면 척도(0~100)로 환산한다
function toPercentScale(score: number | null | undefined): number | null {
  return score == null ? null : ((score - 1) / 4) * 100;
}

// 고객 기회 상세의 "항목별 평가 근거" 표시 순서와 이름 — 응답 축 순서에 기대지 않는다
const CUSTOMER_EVIDENCE_AXIS_LABELS: [CustomerEvidenceAxis['name'], string][] =
  [
    ['PAIN', '문제 경험'],
    ['ATTENTION', '관심 신호'],
    ['PRODUCT', '제품 등장'],
    ['TECHNOLOGY', '해결 가능성'],
    ['COMMITMENT', '구매 · 사용 행동'],
  ];

const DISPLAY_GROUP_TO_SOURCE_TYPE: Record<
  CustomerEvidenceDisplayGroup,
  EvidenceSourceType
> = {
  COMMUNITY: 'community',
  USER_REVIEW: 'review',
  PRODUCT_ARTICLE: 'article',
  TECHNICAL: 'technical',
  MARKET: 'market',
};

// 고객 기회 상세 화면 props
function toCustomerOpportunityDetail(
  customerEvidence: CustomerEvidence
): CustomerOpportunityDetail {
  const countOf = (group: CustomerEvidenceDisplayGroup) =>
    customerEvidence.sourceCounts.find((item) => item.displayGroup === group)
      ?.count ?? 0;

  return {
    axes: CUSTOMER_EVIDENCE_AXIS_LABELS.flatMap(([name, label]) => {
      const axis = customerEvidence.axes.find((item) => item.name === name);
      return axis
        ? [{ label, score: toPercentScale(axis.score), reason: axis.reason }]
        : [];
    }),
    evidence: customerEvidence.evidence.map(
      ({ title, summary, date, url, displayGroup }) => ({
        text: summary ?? title,
        date: date?.replaceAll('-', '.') ?? null,
        url,
        sourceType: displayGroup
          ? DISPLAY_GROUP_TO_SOURCE_TYPE[displayGroup]
          : undefined,
      })
    ),
    sourceCounts: {
      community: countOf('COMMUNITY'),
      review: countOf('USER_REVIEW'),
      article: countOf('PRODUCT_ARTICLE'),
      technical: countOf('TECHNICAL'),
      market: countOf('MARKET'),
    },
  };
}

// 상세 응답(§3) → InformationRightSidebar가 요구하는 props로 변환. 필요한 필드만 골라 쓴다.
// TODO: 실제 상세 조회 훅(hooks/queries/seed-pool)을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toInformationRightSidebarProps(
  detail: BlockDetail,
  bookmarked: boolean,
  comments: BlockComment[],
  onCommentDelete?: (commentId: number) => void
) {
  const latestComment = comments[0];
  const { overall, customerEvidence, market, lgOpportunity } = detail;
  const axisScore = (name: string) =>
    toPercentScale(
      customerEvidence?.axes.find((axis) => axis.name === name)?.score
    );

  return {
    businessDivision: detail.businessType,
    title: detail.name,
    priorityScore: overall.score,
    provisionalSummary: overall.summary,
    hashtags: detail.keywords,
    market: {
      currentSize: market?.currentSize ?? null,
      recentGrowth: market?.recentGrowth ?? null,
      forecastCagr: market?.forecastCagr ?? null,
      historicalCagr: market?.historicalCagr ?? null,
    },
    marketDetail: market
      ? {
          score: market.score,
          growthTrendLabel: market.growthTrendLabel,
          growthRateChangePp: market.growthRateChangePp,
          series: market.series,
          scopeType: market.scopeType,
          scopeLabel: market.scopeLabel,
          geography: market.geography,
          currency: market.currency,
          baseYear: market.baseYear,
        }
      : undefined,
    // 4칸 중 PRODUCT("제품 등장")는 카드에 없고 상세 화면에서만 보여준다
    customerOpportunity: {
      score: customerEvidence?.score ?? null,
      problemExperience: axisScore('PAIN'),
      solvability: axisScore('TECHNOLOGY'),
      purchaseBehavior: axisScore('COMMITMENT'),
      interestSignal: axisScore('ATTENTION'),
    },
    customerOpportunityDetail: customerEvidence
      ? toCustomerOpportunityDetail(customerEvidence)
      : undefined,
    lgOpportunity: {
      score: lgOpportunity?.score ?? null,
      technologyFit: lgOpportunity?.technologyFit ?? null,
      customerChannelFit: lgOpportunity?.customerChannelFit ?? null,
      portfolioFit: lgOpportunity?.portfolioFit ?? null,
    },
    lgOpportunityDetail: lgOpportunity
      ? {
          customerTask: lgOpportunity.customerTask,
          business: lgOpportunity.business,
          relatedProducts: lgOpportunity.relatedProducts,
          relatedTechnologies: lgOpportunity.relatedTechnologies,
          internalChecks: lgOpportunity.internalChecks,
        }
      : undefined,
    commentCount: comments.length,
    // "전체보기"로 여는 ModalComment는 이 블록 자신의 코멘트만 보여줘야 한다 — 바텀바 코멘트
    // 패널(전체 트렌드맵 코멘트함)과는 blockId 쿼리 유무만 다른 같은 API(GET /comments)다.
    comments: toCommentItems(comments, false, onCommentDelete),
    latestComment: latestComment
      ? {
          id: String(latestComment.id),
          nickname: latestComment.authorName,
          date: formatDate(latestComment.createdAt),
          content: latestComment.content,
        }
      : undefined,
    bookmarked,
  };
}

// 북마크 목록 응답(§3) 아이템 → ComponentBookmarkList가 요구하는 props로 변환.
// bookmarked·onBookmarkClick은 호출부(SeedPoolPage)가 로컬 상태로 채운다.
// TODO: 실제 북마크 목록 조회 훅을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toBookmarkListProps(bookmark: Bookmark) {
  return {
    businessDivision: bookmark.businessDivision,
    title: bookmark.title,
    hashtags: bookmark.keywords,
    badgeText: LG_CONNECTION_TYPE_TO_LABEL[bookmark.lgConnection.type],
    technology: bookmark.lgConnection.ownedTechnologies.join(', '),
    product: bookmark.lgConnection.ownedProducts.join(', '),
  };
}

// 최근 본 목록 응답(user 도메인) 아이템 → ViewCard가 요구하는 props로 변환.
// TODO: 실제 최근 본 목록 조회 훅을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toRecentViewListProps(recentView: RecentView) {
  return {
    businessDivision: recentView.businessDivision,
    title: recentView.title,
    hashtags: recentView.keywords,
    score: recentView.overallScore,
    date: recentView.viewedAt,
    bookmarked: recentView.isBookmarked,
  };
}

// 최근 본 목록 응답(user 도메인) 아이템 → PositioningMapLeftSidebar의 "최근 본" 칩이
// 요구하는 SelectedBlockItem으로 변환. TODO: 실제 조회 훅을 만들 때 select 매퍼로 옮긴다.
export function toSelectedBlockItem(recentView: RecentView): SelectedBlockItem {
  return {
    id: String(recentView.blockId),
    title: recentView.title,
    hashtags: recentView.keywords,
    score: recentView.overallScore,
    businessDivision: recentView.businessDivision,
  };
}

// 캔버스에서 선택한 Seed(§3 목록 응답 최소 필드) → "선택 블럭" 칩이 요구하는
// SelectedBlockItem으로 변환.
// ponytail: Seed엔 해시태그가 없다(목록/상세 분리 설계상 상세 응답에만 있음) — 빈 배열로 둔다.
// 실제 API 연동 시 목록 응답에 해시태그가 필요하면 그때 §3 스펙을 다시 확인한다.
export function toSelectedBlockItemFromSeed(seed: Seed): SelectedBlockItem {
  return {
    id: seed.id,
    title: seed.name,
    hashtags: [],
    score: seed.score,
    businessDivision: seed.businessDivision,
  };
}

// 메가트렌드 뷰용 — 블록의 megaTrends에 선택한 메가트렌드가 들어 있는 것만 남긴다.
// TODO: 백엔드가 /megatrend 응답에 code를 추가하면 name 대신 code로 매칭한다 (name은 표기가 바뀌면 깨진다)
export function filterBlocksByMegatrend(
  items: BlockListItem[],
  megatrendName: string
): BlockListItem[] {
  return items.filter((item) =>
    item.megaTrends.some((megaTrend) => megaTrend.name === megatrendName)
  );
}

export type MegatrendView = { id: string; label: string; seeds: Seed[] };

// 사이드바 메가트렌드 선택(mt) → 메가트렌드 뷰. 선택이 없거나 목록·블록이 아직 없으면 null(전체 트렌드).
export function resolveMegatrendView(
  selectedId: string | undefined,
  megatrends: Megatrend[] | undefined,
  items: BlockListItem[] | undefined
): MegatrendView | null {
  const megatrend = megatrends?.find(({ id }) => String(id) === selectedId);
  if (!megatrend || !items) return null;

  return {
    id: `mt-${megatrend.id}`,
    label: megatrend.name,
    seeds: filterBlocksByMegatrend(items, megatrend.name).map(toSeed),
  };
}

// 블록 목록 응답 아이템 → 트렌드맵 Seed. product 라벨은 keywords[1]을 쓴다(제품명 필드가 응답에 없다)
export function toSeed(item: BlockListItem): Seed {
  return {
    id: String(item.id),
    name: item.title,
    score: item.overallScore,
    product: item.keywords[1],
    businessDivision: item.businessDivision,
  };
}

// 블록 목록 응답(§3) 아이템 → ComponentList가 요구하는 props로 변환.
// TODO: 실제 블록 목록 조회 훅을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toComponentListProps(item: BlockListItem) {
  return {
    businessDivision: item.businessDivision,
    title: item.title,
    score: item.overallScore,
    hashtags: item.keywords,
    // analyzedAt은 ISO datetime('2026-09-14T03:30:00Z') — 날짜 부분만 표시
    date: item.analyzedAt.slice(0, 10),
  };
}

// 사이드바 사업부 선택으로 리스트 뷰 아이템을 걸러낸다.
// categoryId가 null이면(사이드바 미선택) 필터를 걸지 않는다 — 트렌드맵의 "전체 트렌드"와 동일한 의미.
export function filterBlockListItems(
  items: BlockListItem[],
  categoryId: BusinessDivision | null
): BlockListItem[] {
  return categoryId == null
    ? items
    : items.filter((item) => item.businessDivision === categoryId);
}

// 코멘트 목록 응답(§3) → ModalComment가 요구하는 CommentItem[]로 변환.
// TODO: url은 실제 라우팅 전까지의 placeholder다 — 원본 블록 이동은 외부 링크가 아니라 클릭 시
// SeedPoolPage의 setSelectedSeedId(String(item.blockId)) 호출로 구현해야 한다. 그때 CommentCard의
// TextLink(앵커)도 버튼 onClick 방식으로 바꿔야 한다.
export function toCommentItems(
  items: BlockComment[],
  showBlockLink = false,
  onDelete?: (commentId: number) => void
): CommentItem[] {
  return items.map((item) => ({
    id: String(item.id),
    name: item.authorName,
    date: formatDate(item.createdAt),
    content: item.content,
    isMine: item.isDeletable,
    onDeleteClick: onDelete ? () => onDelete(item.id) : undefined,
    linkText: showBlockLink ? item.blockTitle : undefined,
    url: showBlockLink ? '#' : undefined,
  }));
}

// 화면에서 먼저 지운(서버 전송 전) 코멘트를 목록에서 뺀다.
export function excludeDeletedComments(
  comments: BlockComment[] | undefined,
  deletedIds: Set<number>
): BlockComment[] {
  return (comments ?? []).filter((comment) => !deletedIds.has(comment.id));
}
