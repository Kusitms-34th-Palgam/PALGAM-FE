import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import type { EvidenceSourceType } from '@/constants/evidenceSourceType';
import type { BlockListItem } from '@/types/blocks/blocks';
import type {
  BlockDetail,
  CustomerEvidence,
  CustomerEvidenceAxis,
  CustomerEvidenceDisplayGroup,
  MarketSize,
} from '@/types/blocks/blockDetail';
import type { Megatrend } from '@/types/megatrend/megatrend';
import type { BlockComment } from '@/types/comments/comments';
import type {
  PositioningMapPreviewBlock,
  PositioningMapSavedBlock,
} from '@/types/positioningMaps/positioningMaps';
import type { RecentView } from '@/types/users/recentViews';
import { formatDate, formatFullDate } from '@/utils/formatDate';
import type { CustomerOpportunityDetail } from './CustomerOpportunityDetailPanel';
import type { CommentItem } from './ModalComment';
import type { SelectedBlockItem } from './positioning/PositioningMapLeftSidebar';

// 응답에 제품명 필드가 없어 keywords[1]을 제품명 라벨로 쓴다 (keywords[0]은 카테고리 코드).
// 백엔드가 keywords 순서·구성을 바꾸면 라벨이 어긋나므로 제품명 필드가 생기면 여기서만 교체한다.
export function getBlockProductLabel(block: Pick<BlockListItem, 'keywords'>) {
  return block.keywords[1];
}

export type BusinessView = {
  unit: SeedPoolCategory;
  seeds: BlockListItem[];
};

// 사이드바 선택 → 사업부 뷰. 선택이 없으면 null(전체 트렌드). 사업부는 단일 선택이 보장된다.
export function resolveBusinessView(
  selectedIds: string[],
  seeds: BlockListItem[]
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

// 시장 규모를 화면 표기 조각으로 나눈다. 억원 → 1500 + 억원, billion·USD_BILLION(둘 다 십억 달러 단위) → $ + 소수 1자리 B
export function formatMarketSize({
  value,
  unit,
}: Pick<MarketSize, 'value' | 'unit'>): {
  prefix?: string;
  amount: string;
  suffix?: string;
} {
  if (unit === '억원') return { amount: String(value), suffix: unit };
  return { prefix: '$', amount: `${Number(value.toFixed(1))}B` };
}

// 고객 기회 상세의 "항목별 평가 근거" 표시 순서와 이름 — 응답 축 순서에 기대지 않는다
const CUSTOMER_EVIDENCE_AXIS_LABELS: [CustomerEvidenceAxis['name'], string][] =
  [
    ['문제 경험', '문제 경험'],
    ['관심 신호', '관심 신호'],
    ['제품 등장', '제품 등장'],
    ['해결 가능성', '해결 가능성'],
    ['구매·사용 행동', '구매 · 사용 행동'],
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
      return axis ? [{ label, score: axis.score, reason: axis.reason }] : [];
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
// bookmarked·comments는 API 응답이 아니라 별도 상태·쿼리(useComments)에서 오므로 useBlockDetail의
// select로 옮기지 않고 위젯에서 직접 합성한다.
export function toInformationRightSidebarProps(
  detail: BlockDetail,
  bookmarked: boolean,
  comments: BlockComment[],
  onCommentDelete?: (commentId: number) => void
) {
  const latestComment = comments[0];
  const { overall, customerEvidence, market, lgOpportunity } = detail;
  const axisScore = (name: CustomerEvidenceAxis['name']) =>
    customerEvidence?.axes.find((axis) => axis.name === name)?.score ?? null;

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
    // 4칸 중 "제품 등장"은 카드에 없고 상세 화면에서만 보여준다
    customerOpportunity: {
      score: customerEvidence?.score ?? null,
      problemExperience: axisScore('문제 경험'),
      solvability: axisScore('해결 가능성'),
      purchaseBehavior: axisScore('구매·사용 행동'),
      interestSignal: axisScore('관심 신호'),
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

// 최근 본 목록 응답(user 도메인) 아이템의 공통 매핑 — ViewCard(바텀바 패널)와
// PositioningMapLeftSidebar의 "최근 본" 칩(SelectedBlockItem)이 이 중 필요한 필드만 골라 쓴다.
// id는 호출부마다 요구 타입이 달라(number vs string) 여기 포함하지 않고 호출부가 직접 붙인다.
export function toRecentViewCardProps(recentView: RecentView) {
  return {
    businessDivision: recentView.businessDivision,
    title: recentView.title,
    hashtags: recentView.keywords,
    score: recentView.overallScore,
    date: formatFullDate(recentView.viewedAt),
    bookmarked: recentView.isBookmarked,
  };
}

// 캔버스에서 선택한 블록 → "선택 블럭" 칩이 요구하는 SelectedBlockItem으로 변환.
export function toSelectedBlockItemFromBlock(
  block: BlockListItem
): SelectedBlockItem {
  return {
    id: block.id,
    title: block.title,
    hashtags: block.keywords,
    score: block.overallScore,
    businessDivision: block.businessDivision,
  };
}

// 선택된 블록 id를 seeds(트렌드맵이 불러온 상위 블록 목록)에서 못 찾으면 recentViews에서 찾는다 —
// "최근 본"에서 고른 블록은 seeds 밖에 있을 수 있어서, id만으로는 어느 쪽에 있는지 모른다.
function resolveByBlockId<T>(
  ids: Iterable<number>,
  seeds: BlockListItem[],
  recentViews: RecentView[],
  fromSeed: (block: BlockListItem) => T,
  fromRecentView: (recentView: RecentView) => T
): T[] {
  const seedById = new Map(seeds.map((seed) => [seed.id, seed]));
  const recentViewById = new Map(
    recentViews.map((recentView) => [recentView.blockId, recentView])
  );
  return [...ids].flatMap((id) => {
    const seed = seedById.get(id);
    if (seed) return [fromSeed(seed)];
    const recentView = recentViewById.get(id);
    return recentView ? [fromRecentView(recentView)] : [];
  });
}

export const resolveSelectedBlockItems = (
  ids: Iterable<number>,
  seeds: BlockListItem[],
  recentViews: RecentView[]
): SelectedBlockItem[] =>
  resolveByBlockId(
    ids,
    seeds,
    recentViews,
    toSelectedBlockItemFromBlock,
    (recentView) => ({
      id: recentView.blockId,
      ...toRecentViewCardProps(recentView),
    })
  );

// 저장 맵 상세(GET /positioning-maps/{mapId})는 저장 당시 좌표를 그대로 내려주고, 저장 시점에
// 좌표 없는 블록은 이미 거부되므로(POST 문서) coordinateStatus 없이도 항상 배치 가능하다 —
// PositioningMapCanvas가 쓰는 PositioningMapPreviewBlock 형태로 상수만 채워 맞춘다.
export const toPositioningMapPreviewBlocks = (
  blocks: PositioningMapSavedBlock[]
): PositioningMapPreviewBlock[] =>
  blocks.map((block) => ({ ...block, coordinateStatus: 'READY' }));

// 저장 맵 편집(SeedPoolPage의 commitSavedMapEdit)이 이름·블록 구성 중 뭐가 바뀌었는지
// 판단한다 — 백엔드가 블록 구성 변경은 PATCH로 못 받으므로(재생성 필요) 구분이 필요하다.
export function resolveSavedMapEditKind(
  current: { name: string; blockIds: number[] },
  snapshot: { name: string; blockIds: Set<number> }
): 'blocks' | 'name' | 'none' {
  const blocksChanged =
    current.blockIds.length !== snapshot.blockIds.size ||
    current.blockIds.some((id) => !snapshot.blockIds.has(id));
  if (blocksChanged) return 'blocks';
  return current.name !== snapshot.name ? 'name' : 'none';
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

// 리스트 뷰 표시 순서 — 페이지 계산(코멘트 링크 이동 등)도 반드시 이 순서를 기준으로 해야 한다
export function sortByLatestAnalyzed<T extends { analyzedAt: string }>(
  items: T[]
): T[] {
  return [...items].sort(
    (a, b) => Date.parse(b.analyzedAt) - Date.parse(a.analyzedAt)
  );
}

// 헤더·북마크 검색 공용 — keyword는 useDebouncedSearch가 공백 제거·소문자로 정규화해 넘긴다
export function matchesSearchKeyword(
  item: { title: string; keywords: string[] },
  keyword: string
): boolean {
  return [item.title, ...item.keywords].some((text) =>
    text.toLowerCase().includes(keyword)
  );
}

export type MegatrendView = {
  id: string;
  label: string;
  seeds: BlockListItem[];
};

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
    seeds: filterBlocksByMegatrend(items, megatrend.name),
  };
}

// 코멘트 목록 응답(§3) → ModalComment가 요구하는 CommentItem[]로 변환.
// TODO: url은 실제 라우팅 전까지의 placeholder다 — 원본 블록 이동은 외부 링크가 아니라 클릭 시
// SeedPoolPage의 setSelectedBlockId(item.blockId) 호출로 구현해야 한다. 그때 CommentCard의
// TextLink(앵커)도 버튼 onClick 방식으로 바꿔야 한다.
export function toCommentItems(
  items: BlockComment[],
  showBlockLink = false,
  onDelete?: (commentId: number) => void,
  onLinkClick?: (blockId: number) => void
): CommentItem[] {
  return items.map((item) => ({
    id: String(item.id),
    name: item.authorName,
    date: formatDate(item.createdAt),
    content: item.content,
    isMine: item.isDeletable,
    onDeleteClick: onDelete ? () => onDelete(item.id) : undefined,
    linkText: showBlockLink ? item.blockTitle : undefined,
    onLinkClick: showBlockLink ? () => onLinkClick?.(item.blockId) : undefined,
  }));
}

// 화면에서 먼저 지운(서버 전송 전) 코멘트를 목록에서 뺀다.
export function excludeDeletedComments(
  comments: BlockComment[] | undefined,
  deletedIds: Set<number>
): BlockComment[] {
  return (comments ?? []).filter((comment) => !deletedIds.has(comment.id));
}
