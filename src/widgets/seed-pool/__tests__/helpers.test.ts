import { SEED_POOL_MOCK_SEEDS } from '@/mocks/seedPoolSeeds';
import type { BlockListItem } from '@/types/blocks/blockList';
import type { Bookmark } from '@/types/bookmarks/bookmarks';
import type { BlockComment } from '@/types/comments/comments';
import type { Seed } from '@/types/seed-pool/seed';
import type { RecentView } from '@/types/users/recentViews';
import {
  excludeDeletedComments,
  filterBlockListItems,
  resolveBusinessView as resolve,
  toBookmarkListProps,
  toCommentItems,
  toComponentListProps,
  toRecentViewListProps,
  toSelectedBlockItem,
  toSelectedBlockItemFromSeed,
} from '@/widgets/seed-pool/helpers';

const resolveBusinessView = (ids: string[]) =>
  resolve(ids, SEED_POOL_MOCK_SEEDS);

describe('resolveBusinessView', () => {
  it('선택이 없으면 null (전체 트렌드)', () => {
    expect(resolveBusinessView([])).toBeNull();
  });

  it('사업부를 선택하면 그 사업부의 seeds만 돌려준다', () => {
    const view = resolveBusinessView(['KITCHEN_SOLUTION']);

    expect(view?.unit.id).toBe('KITCHEN_SOLUTION');
    expect(
      view?.seeds.every((seed) => seed.businessDivision === 'KITCHEN_SOLUTION')
    ).toBe(true);
  });

  it('사업부 id와 매칭되지 않으면 null (전체 트렌드)', () => {
    expect(resolveBusinessView(['megatrend-1'])).toBeNull();
  });
});

const BLOCK_LIST_ITEM: BlockListItem = {
  id: 101,
  title: '1인 가구 맞춤 식기세척기 반복 검색 및 구매 전환',
  summary: '요약',
  businessDivision: 'LIVING_SOLUTION',
  megaTrends: [{ code: 'SMART_HOME', name: '스마트홈·자동화' }],
  keywords: ['UV살균', '소형 송풍 모듈'],
  overallScore: 82,
  scoreStatus: 'SCORED',
  bookmarked: false,
  commentCount: 0,
  analyzedAt: '2026-09-14T03:30:00Z',
};

describe('toComponentListProps', () => {
  it('businessDivision을 그대로, overallScore/keywords를 score/hashtags로, analyzedAt 날짜 부분을 date로 매핑한다', () => {
    expect(toComponentListProps(BLOCK_LIST_ITEM)).toEqual({
      businessDivision: 'LIVING_SOLUTION',
      title: BLOCK_LIST_ITEM.title,
      score: 82,
      hashtags: ['UV살균', '소형 송풍 모듈'],
      date: '2026-09-14',
    });
  });
});

const BOOKMARK: Bookmark = {
  id: 201,
  title: '반려동물 전용 소형 공기청정기',
  businessDivision: 'COMPONENT_SOLUTION',
  keywords: ['펫가전', '소형 공기청정기'],
  lgConnection: {
    type: 'OPPORTUNITY',
    ownedTechnologies: ['소형 모터 기술', '집진 필터 기술'],
    ownedProducts: ['퓨리케어 미니'],
  },
};

describe('toBookmarkListProps', () => {
  it('businessDivision을 그대로, keywords를 hashtags로, lgConnection을 badgeText/technology/product로 매핑한다', () => {
    expect(toBookmarkListProps(BOOKMARK)).toEqual({
      businessDivision: 'COMPONENT_SOLUTION',
      title: BOOKMARK.title,
      hashtags: ['펫가전', '소형 공기청정기'],
      badgeText: '기회',
      technology: '소형 모터 기술, 집진 필터 기술',
      product: '퓨리케어 미니',
    });
  });

  it('keywords가 빈 배열이면 hashtags도 빈 배열이다', () => {
    expect(toBookmarkListProps({ ...BOOKMARK, keywords: [] }).hashtags).toEqual(
      []
    );
  });

  it('ownedTechnologies·ownedProducts가 빈 배열이면 technology·product가 빈 문자열이다', () => {
    const result = toBookmarkListProps({
      ...BOOKMARK,
      lgConnection: {
        ...BOOKMARK.lgConnection,
        ownedTechnologies: [],
        ownedProducts: [],
      },
    });

    expect(result.technology).toBe('');
    expect(result.product).toBe('');
  });
});

const RECENT_VIEW: RecentView = {
  blockId: 301,
  title: '반려동물 전용 소형 공기청정기',
  businessDivision: 'LIVING_SOLUTION',
  overallScore: 88,
  keywords: ['펫가전', '소형 공기청정기'],
  isBookmarked: true,
  viewedAt: '2026-08-24',
};

describe('toRecentViewListProps', () => {
  it('businessDivision을 그대로, overallScore를 score로, keywords를 hashtags로, viewedAt을 date로, isBookmarked를 bookmarked로 매핑한다', () => {
    expect(toRecentViewListProps(RECENT_VIEW)).toEqual({
      businessDivision: 'LIVING_SOLUTION',
      title: RECENT_VIEW.title,
      hashtags: ['펫가전', '소형 공기청정기'],
      score: 88,
      date: '2026-08-24',
      bookmarked: true,
    });
  });

  it('isBookmarked가 false면 bookmarked도 false다', () => {
    expect(
      toRecentViewListProps({ ...RECENT_VIEW, isBookmarked: false }).bookmarked
    ).toBe(false);
  });
});

const BLOCK_COMMENT: BlockComment = {
  id: 401,
  blockId: 101,
  blockTitle: '1인 가구 맞춤 식기세척기 반복 검색 및 구매 전환',
  authorName: '홍길동',
  content: '흥미로운 트렌드네요',
  createdAt: '2026-08-24T03:30:00Z',
  isDeletable: true,
};

describe('toCommentItems', () => {
  it('showBlockLink 미지정 시(기본값 false) linkText·url이 undefined다', () => {
    const [item] = toCommentItems([BLOCK_COMMENT]);

    expect(item.linkText).toBeUndefined();
    expect(item.url).toBeUndefined();
  });

  it('showBlockLink가 true면 linkText가 blockTitle로 채워지고 url이 채워진다', () => {
    const [item] = toCommentItems([BLOCK_COMMENT], true);

    expect(item.linkText).toBe(BLOCK_COMMENT.blockTitle);
    expect(item.url).toBe('#');
  });

  it('onDelete를 주면 onDeleteClick 호출 시 해당 코멘트 id를 넘긴다', () => {
    const onDelete = vi.fn();

    const [item] = toCommentItems([BLOCK_COMMENT], false, onDelete);
    item.onDeleteClick?.();

    expect(onDelete).toHaveBeenCalledExactlyOnceWith(BLOCK_COMMENT.id);
  });

  it('onDelete를 안 주면 onDeleteClick이 undefined다', () => {
    const [item] = toCommentItems([BLOCK_COMMENT]);

    expect(item.onDeleteClick).toBeUndefined();
  });
});

describe('excludeDeletedComments', () => {
  const OTHER_COMMENT: BlockComment = { ...BLOCK_COMMENT, id: 402 };
  const DATA = { items: [BLOCK_COMMENT, OTHER_COMMENT], totalCount: 12 };

  it('삭제한 id를 items에서 빼고 totalCount를 뺀 개수만큼 줄인다', () => {
    const result = excludeDeletedComments(DATA, new Set([BLOCK_COMMENT.id]));

    expect(result.items).toEqual([OTHER_COMMENT]);
    expect(result.totalCount).toBe(11);
  });

  it('삭제한 id가 없으면(빈 Set) 그대로 돌려준다', () => {
    expect(excludeDeletedComments(DATA, new Set())).toEqual(DATA);
  });

  it('data가 undefined면 빈 목록과 totalCount 0을 돌려준다', () => {
    expect(excludeDeletedComments(undefined, new Set([1]))).toEqual({
      items: [],
      totalCount: 0,
    });
  });
});

describe('filterBlockListItems', () => {
  it('categoryId가 null이면 사업부 필터를 걸지 않는다', () => {
    expect(filterBlockListItems([BLOCK_LIST_ITEM], null)).toEqual([
      BLOCK_LIST_ITEM,
    ]);
  });

  it('businessDivision이 categoryId와 일치하면 남긴다', () => {
    expect(filterBlockListItems([BLOCK_LIST_ITEM], 'LIVING_SOLUTION')).toEqual([
      BLOCK_LIST_ITEM,
    ]);
  });

  it('categoryId가 일치하지 않으면 걸러진다', () => {
    expect(filterBlockListItems([BLOCK_LIST_ITEM], 'KITCHEN_SOLUTION')).toEqual(
      []
    );
  });
});

describe('toSelectedBlockItem', () => {
  it('blockId를 id(문자열)로, title/keywords/overallScore/businessDivision을 title/hashtags/score/businessDivision으로 매핑한다', () => {
    expect(toSelectedBlockItem(RECENT_VIEW)).toEqual({
      id: '301',
      title: RECENT_VIEW.title,
      hashtags: ['펫가전', '소형 공기청정기'],
      score: 88,
      businessDivision: 'LIVING_SOLUTION',
    });
  });
});

const SEED: Seed = {
  id: 'seed-1',
  name: '반려동물 전용 소형 공기청정기',
  score: 88,
  product: '공기청정기',
  businessDivision: 'LIVING_SOLUTION',
};

describe('toSelectedBlockItemFromSeed', () => {
  it('id/name/score/businessDivision을 id/title/score/businessDivision으로 매핑하고 hashtags는 빈 배열이다', () => {
    expect(toSelectedBlockItemFromSeed(SEED)).toEqual({
      id: 'seed-1',
      title: SEED.name,
      hashtags: [],
      score: 88,
      businessDivision: 'LIVING_SOLUTION',
    });
  });
});
