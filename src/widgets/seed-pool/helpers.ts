import {
  SEED_POOL_CATEGORIES,
  type SeedPoolCategory,
} from '@/constants/seedPoolCategories';
import { BUSINESS_DIVISION_TO_CATEGORY } from '@/constants/seedBusinessDivision';
import { LG_CONNECTION_TYPE_TO_LABEL } from '@/constants/seedLgConnectionType';
import { RELATION_TYPE_TO_PROPERTY } from '@/constants/seedRelationType';
import type { SeedPoolProperty } from '@/types/seed-pool/property';
import type { Seed } from '@/types/seed-pool/seed';
import type { BlockDetail } from '@/types/blocks/blockDetail';
import type { BlockListItem } from '@/types/blocks/blockList';
import type { BlockComment } from '@/types/comments/comments';
import { formatDate } from '@/utils/formatDate';
import type { CommentItem } from './ModalComment';

export type BusinessView = {
  unit: SeedPoolCategory;
  seeds: Seed[];
  // null이면 전체 표시, 배열이면 그 품목 블록만 남기고 나머지는 그 자리에서 숨김
  visibleProducts: string[] | null;
};

// 사이드바 선택 → 사업부 뷰. 선택이 없으면 null(전체 트렌드). 사업부는 단일 선택이 보장된다.
export function resolveBusinessView(
  selectedIds: string[],
  seeds: Seed[]
): BusinessView | null {
  if (selectedIds.length === 0) return null;
  const selected = new Set(selectedIds);

  const unit = SEED_POOL_CATEGORIES.find((category) =>
    category.children.length > 0
      ? category.children.some((child) => selected.has(child.id))
      : selected.has(category.id)
  );
  if (!unit) return null;

  const unitSeeds = seeds.filter((seed) => seed.category === unit.id);

  const selectedChildren = unit.children.filter((child) =>
    selected.has(child.id)
  );
  const allSelected =
    unit.children.length === 0 ||
    selectedChildren.length === unit.children.length;
  // 품목 필터는 child.label ↔ seed.product 문자열 일치로 건다. 목 데이터가 label에서
  // product를 만들어 성립하는 것 — API 계약(§3) 확정 시 id 매칭으로 바꿔야 한다.
  const visibleProducts = allSelected
    ? null
    : selectedChildren.map((child) => child.label);

  return { unit, seeds: unitSeeds, visibleProducts };
}

// 현재 화면에 실제로 보이는 블록 수 (품목 필터 + LG 연관성 필터 모두 반영).
// resolveBusinessView와 분리한 이유: 배치(packSeedPool) 입력인 view.seeds는
// LG 연관성 필터가 바뀌어도 재생성되면 안 되므로(§7.3 — 배치는 바꾸지 않는다),
// 이 개수 계산은 별도 useMemo로 걸어 배치 재계산과 무관하게 둔다.
export function countVisibleSeeds(
  seeds: Seed[],
  visibleProducts: string[] | null,
  visibleProperties: SeedPoolProperty[]
): number {
  return seeds.filter(
    (seed) =>
      (visibleProducts == null || visibleProducts.includes(seed.product)) &&
      visibleProperties.includes(seed.property)
  ).length;
}

// 상세 응답(§3) → InformationRightSidebar가 요구하는 props로 변환. 필요한 필드만 골라 쓴다.
// TODO: 실제 상세 조회 훅(hooks/queries/seed-pool)을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toInformationRightSidebarProps(
  detail: BlockDetail,
  bookmarked: boolean
) {
  const latestComment = detail.comments.items[0];

  return {
    property: RELATION_TYPE_TO_PROPERTY[detail.relationType],
    title: detail.title,
    score: detail.overallScore,
    // ponytail: 반복성·증가성·출처 다양성 점수는 아직 API 계약에 없음 — 임시 고정값.
    // 백엔드 필드가 정해지면 detail.analysis에서 매핑하도록 교체한다.
    repeatabilityScore: 90,
    growthScore: 85,
    sourceDiversityScore: 70,
    hashtags: detail.keywords,
    commentCount: detail.commentCount,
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

// 블록 목록 응답(§3) 아이템 → ComponentList가 요구하는 props로 변환.
// TODO: 실제 블록 목록 조회 훅을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toComponentListProps(item: BlockListItem) {
  return {
    property: RELATION_TYPE_TO_PROPERTY[item.relationType],
    title: item.title,
    score: item.overallScore,
    hashtags: item.keywords,
    // analyzedAt은 ISO datetime('2026-09-14T03:30:00Z') — 날짜 부분만 표시
    date: item.analyzedAt.slice(0, 10),
  };
}

// 상단 필터 칩(property) + 사이드바 사업부 선택으로 리스트 뷰 아이템을 걸러낸다.
// categoryId가 null이면(사이드바 미선택) 사업부 필터는 걸지 않는다 — 트렌드맵의 "전체 트렌드"와 동일한 의미.
export function filterBlockListItems(
  items: BlockListItem[],
  visibleProperties: SeedPoolProperty[],
  categoryId: string | null
): BlockListItem[] {
  return items.filter(
    (item) =>
      visibleProperties.includes(
        RELATION_TYPE_TO_PROPERTY[item.relationType]
      ) &&
      (categoryId == null ||
        BUSINESS_DIVISION_TO_CATEGORY[item.businessDivision] === categoryId)
  );
}

// 코멘트 목록 응답(§3) → ModalComment가 요구하는 CommentItem[]로 변환.
// TODO: 실제 코멘트 목록 조회 훅을 만들 때 select 매퍼로 그 훅 파일 안으로 옮긴다.
export function toCommentItems(items: BlockComment[]): CommentItem[] {
  return items.map((item) => ({
    id: String(item.id),
    name: item.authorName,
    date: formatDate(item.createdAt),
    content: item.content,
    isMine: item.isDeletable,
  }));
}
