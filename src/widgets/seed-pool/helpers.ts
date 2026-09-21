import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import { LG_CONNECTION_TYPE_TO_LABEL } from '@/constants/seedLgConnectionType';
import type { BusinessDivision } from '@/types/businessDivision';
import type { Seed } from '@/types/seed-pool/seed';
import type { BlockDetail } from '@/types/blocks/blockDetail';
import type { BlockListItem } from '@/types/blocks/blockList';
import type { Bookmark } from '@/types/bookmarks/bookmarks';
import type {
  BlockComment,
  CommentListResponse,
} from '@/types/comments/comments';
import type { RecentView } from '@/types/users/recentViews';
import { formatDate } from '@/utils/formatDate';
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

// 상세 응답(§3) → InformationRightSidebar가 요구하는 props로 변환. 필요한 필드만 골라 쓴다.
// TODO: 실제 상세 조회 훅(hooks/queries/seed-pool)을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toInformationRightSidebarProps(
  detail: BlockDetail,
  bookmarked: boolean,
  comments: CommentListResponse['data'],
  onCommentDelete?: (commentId: number) => void
) {
  const latestComment = comments.items[0];

  return {
    businessDivision: detail.businessDivision,
    title: detail.title,
    score: detail.overallScore,
    // ponytail: 반복성·증가성·출처 다양성 점수는 아직 API 계약에 없음 — 임시 고정값.
    // 백엔드 필드가 정해지면 detail.analysis에서 매핑하도록 교체한다.
    repeatabilityScore: 90,
    growthScore: 85,
    sourceDiversityScore: 70,
    hashtags: detail.keywords,
    commentCount: comments.totalCount,
    // "전체보기"로 여는 ModalComment는 이 블록 자신의 코멘트만 보여줘야 한다 — 바텀바 코멘트
    // 패널(전체 트렌드맵 코멘트함)과는 blockId 쿼리 유무만 다른 같은 API(GET /comments)다.
    comments: toCommentItems(comments.items, false, onCommentDelete),
    latestComment: latestComment
      ? {
          id: String(latestComment.id),
          nickname: latestComment.authorName,
          date: formatDate(latestComment.createdAt),
          content: latestComment.content,
        }
      : undefined,
    connectionBadgeText:
      LG_CONNECTION_TYPE_TO_LABEL[detail.analysis.lgConnection.type],
    // 보유 기술·제품이 여러 건일 수 있어 하나의 줄로 합친다 (Figma는 한 줄 표기)
    technology: detail.analysis.lgConnection.ownedTechnologies.join(', '),
    product: detail.analysis.lgConnection.ownedProducts.join(', '),
    whyTrending: detail.analysis.whyTrending.map((item) => ({
      text: item.text,
      href: item.sourceUrl,
    })),
    competitorStartup: detail.analysis.competitorStartup.map((item) => ({
      text: item.text,
      href: item.sourceUrl,
    })),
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

// 화면에서 먼저 지운(서버 전송 전) 코멘트를 목록과 전체 개수에서 뺀다.
export function excludeDeletedComments(
  data: CommentListResponse['data'] | undefined,
  deletedIds: Set<number>
): CommentListResponse['data'] {
  const items = (data?.items ?? []).filter((item) => !deletedIds.has(item.id));
  const hiddenCount = (data?.items.length ?? 0) - items.length;
  return { items, totalCount: (data?.totalCount ?? 0) - hiddenCount };
}
