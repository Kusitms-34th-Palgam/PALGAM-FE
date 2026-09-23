import { SEED_POOL_MOCK_BLOCK_DETAIL } from '@/mocks/seedPoolSeedDetail';
import type { BlockMarket, CustomerEvidence } from '@/types/blocks/blockDetail';
import type { BlockListItem } from '@/types/blocks/blocks';
import type { BlockComment } from '@/types/comments/comments';
import type { RecentView } from '@/types/users/recentViews';
import type { PositioningMapSavedBlock } from '@/types/positioningMaps/positioningMaps';
import {
  excludeDeletedComments,
  filterBlocksByMegatrend,
  formatMarketSize,
  getBlockProductLabel,
  matchesSearchKeyword,
  resolveBusinessView as resolve,
  resolveMegatrendView,
  resolveSavedMapEditKind,
  resolveSelectedBlockItems,
  sortByLatestAnalyzed,
  toCommentItems,
  toInformationRightSidebarProps,
  toPositioningMapPreviewBlocks,
  toRecentViewCardProps,
  toSelectedBlockItemFromBlock,
} from '@/widgets/seed-pool/helpers';

const BLOCK_ITEM: BlockListItem = {
  id: 101,
  title: '1인 가구 맞춤 식기세척기 반복 검색 및 구매 전환',
  summary: '요약',
  businessDivision: 'LIVING_SOLUTION',
  megaTrends: [{ code: 'SMART_HOME', name: '스마트홈·자동화' }],
  relationType: null,
  keywords: ['UV살균', '소형 송풍 모듈'],
  overallScore: 82,
  coverage: 1,
  scoreStatus: 'READY',
  bookmarked: false,
  commentCount: 0,
  analyzedAt: '2026-09-14T03:30:00Z',
};

const BLOCK_ITEMS: BlockListItem[] = [
  { ...BLOCK_ITEM, id: 1, businessDivision: 'KITCHEN_SOLUTION' },
  { ...BLOCK_ITEM, id: 2, businessDivision: 'LIVING_SOLUTION' },
  { ...BLOCK_ITEM, id: 3, businessDivision: 'KITCHEN_SOLUTION' },
];

const resolveBusinessView = (ids: string[]) => resolve(ids, BLOCK_ITEMS);

describe('resolveBusinessView', () => {
  it('선택이 없으면 null (전체 트렌드)', () => {
    expect(resolveBusinessView([])).toBeNull();
  });

  it('사업부를 선택하면 그 사업부의 seeds만 돌려준다', () => {
    const view = resolveBusinessView(['KITCHEN_SOLUTION']);

    expect(view?.unit.id).toBe('KITCHEN_SOLUTION');
    expect(view?.seeds.map((seed) => seed.id)).toEqual([1, 3]);
  });

  it('사업부 id와 매칭되지 않으면 null (전체 트렌드)', () => {
    expect(resolveBusinessView(['megatrend-1'])).toBeNull();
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

describe('toRecentViewCardProps', () => {
  it('businessDivision을 그대로, overallScore를 score로, keywords를 hashtags로, viewedAt을 date로, isBookmarked를 bookmarked로 매핑한다 (id는 호출부마다 요구 타입이 달라 포함하지 않는다)', () => {
    expect(toRecentViewCardProps(RECENT_VIEW)).toEqual({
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
      toRecentViewCardProps({ ...RECENT_VIEW, isBookmarked: false }).bookmarked
    ).toBe(false);
  });
});

// "최근 본"에서 고른 블록은 트렌드맵이 불러온 seeds 밖에 있을 수 있어, id가 어느 쪽에
// 있는지 모른 채로 seeds → recentViews 순으로 찾는 분기(resolveByBlockId)를 검증한다.
describe('resolveSelectedBlockItems', () => {
  it('id가 seeds에 있으면 toSelectedBlockItemFromBlock으로 매핑한다', () => {
    expect(resolveSelectedBlockItems([1], BLOCK_ITEMS, [])).toEqual([
      toSelectedBlockItemFromBlock(BLOCK_ITEMS[0]),
    ]);
  });

  it('id가 seeds엔 없고 recentViews에만 있으면 toRecentViewCardProps 기반으로 매핑한다', () => {
    expect(
      resolveSelectedBlockItems([RECENT_VIEW.blockId], BLOCK_ITEMS, [
        RECENT_VIEW,
      ])
    ).toEqual([
      {
        id: RECENT_VIEW.blockId,
        title: RECENT_VIEW.title,
        hashtags: RECENT_VIEW.keywords,
        score: RECENT_VIEW.overallScore,
        businessDivision: RECENT_VIEW.businessDivision,
        date: RECENT_VIEW.viewedAt,
        bookmarked: RECENT_VIEW.isBookmarked,
      },
    ]);
  });

  it('id가 seeds·recentViews 어디에도 없으면 결과에서 조용히 빠진다', () => {
    expect(
      resolveSelectedBlockItems([999], BLOCK_ITEMS, [RECENT_VIEW])
    ).toEqual([]);
  });

  it('seeds·recentViews·미존재 id가 섞여 있으면 주어진 순서대로 매칭된 것만 남긴다', () => {
    const result = resolveSelectedBlockItems(
      [1, 999, RECENT_VIEW.blockId],
      BLOCK_ITEMS,
      [RECENT_VIEW]
    );

    expect(result.map((item) => item.id)).toEqual([1, RECENT_VIEW.blockId]);
  });
});

describe('toPositioningMapPreviewBlocks', () => {
  const SAVED_BLOCK: PositioningMapSavedBlock = {
    blockId: 45,
    title: 'Breville Oracle 커피 자동화',
    keywords: ['coffee', '전자동', '자동추출'],
    businessDivision: 'KITCHEN_SOLUTION',
    overallScore: 54.76,
    relativeX: 0.62,
    relativeY: 0.81,
    displayOrder: 1,
  };

  it('저장된 블록에 coordinateStatus: READY를 채워 PositioningMapPreviewBlock 형태로 변환한다', () => {
    expect(toPositioningMapPreviewBlocks([SAVED_BLOCK])).toEqual([
      { ...SAVED_BLOCK, coordinateStatus: 'READY' },
    ]);
  });

  it('빈 배열을 넘기면 빈 배열을 돌려준다', () => {
    expect(toPositioningMapPreviewBlocks([])).toEqual([]);
  });
});

describe('resolveSavedMapEditKind', () => {
  const SNAPSHOT = { name: '테스트 맵', blockIds: new Set([1, 2]) };

  it('블록 구성이 바뀌면(개수·id 중 하나라도) blocks를 반환한다', () => {
    expect(
      resolveSavedMapEditKind(
        { name: '테스트 맵', blockIds: [1, 2, 3] },
        SNAPSHOT
      )
    ).toBe('blocks');
    expect(
      resolveSavedMapEditKind({ name: '테스트 맵', blockIds: [1, 3] }, SNAPSHOT)
    ).toBe('blocks');
  });

  it('블록은 그대로고 이름만 바뀌면 name을 반환한다', () => {
    expect(
      resolveSavedMapEditKind(
        { name: '수정된 이름', blockIds: [1, 2] },
        SNAPSHOT
      )
    ).toBe('name');
  });

  it('둘 다 그대로면 none을 반환한다', () => {
    expect(
      resolveSavedMapEditKind({ name: '테스트 맵', blockIds: [1, 2] }, SNAPSHOT)
    ).toBe('none');
  });

  it('블록 순서만 다르면(내용은 동일) none을 반환한다', () => {
    expect(
      resolveSavedMapEditKind({ name: '테스트 맵', blockIds: [2, 1] }, SNAPSHOT)
    ).toBe('none');
  });

  it('블록·이름이 둘 다 바뀌면 blocks를 우선 반환한다(POST 한 번으로 둘 다 반영)', () => {
    expect(
      resolveSavedMapEditKind(
        { name: '수정된 이름', blockIds: [1, 2, 3] },
        SNAPSHOT
      )
    ).toBe('blocks');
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
  it('showBlockLink 미지정 시(기본값 false) linkText·onLinkClick이 undefined다', () => {
    const [item] = toCommentItems([BLOCK_COMMENT]);

    expect(item.linkText).toBeUndefined();
    expect(item.onLinkClick).toBeUndefined();
  });

  it('showBlockLink가 true면 linkText가 blockTitle로 채워지고 onLinkClick 호출 시 해당 코멘트의 blockId를 넘긴다', () => {
    const onLinkClick = vi.fn();

    const [item] = toCommentItems(
      [BLOCK_COMMENT],
      true,
      undefined,
      onLinkClick
    );
    item.onLinkClick?.();

    expect(item.linkText).toBe(BLOCK_COMMENT.blockTitle);
    expect(onLinkClick).toHaveBeenCalledExactlyOnceWith(BLOCK_COMMENT.blockId);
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
  const COMMENTS = [BLOCK_COMMENT, OTHER_COMMENT];

  it('삭제한 id의 코멘트를 목록에서 뺀다', () => {
    expect(
      excludeDeletedComments(COMMENTS, new Set([BLOCK_COMMENT.id]))
    ).toEqual([OTHER_COMMENT]);
  });

  it('삭제한 id가 없으면(빈 Set) 그대로 돌려준다', () => {
    expect(excludeDeletedComments(COMMENTS, new Set())).toEqual(COMMENTS);
  });

  it('코멘트가 undefined면 빈 배열을 돌려준다', () => {
    expect(excludeDeletedComments(undefined, new Set([1]))).toEqual([]);
  });
});

describe('filterBlocksByMegatrend', () => {
  it('megaTrends에 같은 이름이 있는 블록만 남긴다', () => {
    const other = { ...BLOCK_ITEM, id: 102, megaTrends: [] };

    expect(
      filterBlocksByMegatrend([BLOCK_ITEM, other], '스마트홈·자동화')
    ).toEqual([BLOCK_ITEM]);
  });

  it('일치하는 이름이 없으면 빈 배열이다', () => {
    expect(filterBlocksByMegatrend([BLOCK_ITEM], '펫')).toEqual([]);
  });
});

describe('sortByLatestAnalyzed', () => {
  it('analyzedAt이 최신인 순으로 정렬하고 원본 배열은 바꾸지 않는다', () => {
    const older = { ...BLOCK_ITEM, id: 1, analyzedAt: '2026-09-01T00:00:00Z' };
    const newer = { ...BLOCK_ITEM, id: 2, analyzedAt: '2026-09-02T00:00:00Z' };
    const items = [older, newer];

    expect(sortByLatestAnalyzed(items)).toEqual([newer, older]);
    expect(items).toEqual([older, newer]);
  });
});

describe('matchesSearchKeyword', () => {
  const item = {
    title: 'Breville Oracle 커피',
    keywords: ['coffee', '전자동'],
  };

  it('title에 검색어가 포함되면 대소문자와 무관하게 true다', () => {
    expect(matchesSearchKeyword(item, 'oracle')).toBe(true);
  });

  it('title에 없어도 keywords 중 하나에 포함되면 true다', () => {
    expect(matchesSearchKeyword(item, '전자')).toBe(true);
  });

  it('title·keywords 어디에도 없으면 false다', () => {
    expect(matchesSearchKeyword(item, '세탁')).toBe(false);
  });
});

describe('resolveMegatrendView', () => {
  const megatrends = [{ id: 7, name: '스마트홈·자동화' }];

  it('선택한 메가트렌드의 이름을 라벨로, 해당 블록만 seeds로 만든다', () => {
    const view = resolveMegatrendView('7', megatrends, [BLOCK_ITEM]);

    expect(view).toMatchObject({ id: 'mt-7', label: '스마트홈·자동화' });
    expect(view?.seeds.map((seed) => seed.id)).toEqual([101]);
  });

  it('선택이 없거나 목록·블록이 아직 없으면 null이다', () => {
    expect(resolveMegatrendView(undefined, megatrends, [])).toBeNull();
    expect(resolveMegatrendView('7', undefined, [BLOCK_ITEM])).toBeNull();
    expect(resolveMegatrendView('7', megatrends, undefined)).toBeNull();
  });
});

describe('toSelectedBlockItemFromBlock', () => {
  it('id/title/keywords/overallScore/businessDivision을 id/title/hashtags/score/businessDivision으로 매핑한다', () => {
    expect(toSelectedBlockItemFromBlock(BLOCK_ITEM)).toEqual({
      id: 101,
      title: BLOCK_ITEM.title,
      hashtags: ['UV살균', '소형 송풍 모듈'],
      score: 82,
      businessDivision: 'LIVING_SOLUTION',
    });
  });
});

describe('formatMarketSize', () => {
  it('억원이면 숫자 그대로 + 단위를 뒤에 붙인다', () => {
    expect(formatMarketSize({ value: 1500, unit: '억원' })).toEqual({
      amount: '1500',
      suffix: '억원',
    });
  });

  it('billion·USD_BILLION은 표기만 다를 뿐 동일하게 "$" + 소수 1자리 B로 변환한다', () => {
    expect(formatMarketSize({ value: 2.4, unit: 'billion' })).toEqual({
      prefix: '$',
      amount: '2.4B',
    });
    expect(formatMarketSize({ value: 3, unit: 'USD_BILLION' }).amount).toBe(
      '3B'
    );
  });

  it('1 미만이어도 M으로 환산하지 않고 B로 그대로 표기한다', () => {
    expect(formatMarketSize({ value: 0.62, unit: 'USD_BILLION' })).toEqual({
      prefix: '$',
      amount: '0.6B',
    });
  });
});

describe('toInformationRightSidebarProps', () => {
  const comments = SEED_POOL_MOCK_BLOCK_DETAIL.comments.items;

  it('상세 응답을 사이드바 props로 매핑한다 (축 점수는 이미 0~100 스케일로 온다)', () => {
    const props = toInformationRightSidebarProps(
      SEED_POOL_MOCK_BLOCK_DETAIL,
      true,
      comments
    );

    expect(props.title).toBe(SEED_POOL_MOCK_BLOCK_DETAIL.name);
    expect(props.businessDivision).toBe('LIVING_SOLUTION');
    expect(props.priorityScore).toBe(70.67);
    expect(props.market.forecastCagr).toBe(18.2);
    expect(props.market.historicalCagr).toBeNull();
    expect(props.customerOpportunity.problemExperience).toBeCloseTo(75);
    expect(props.customerOpportunity.solvability).toBeCloseTo(80);
    expect(props.customerOpportunity.purchaseBehavior).toBeCloseTo(50);
    expect(props.customerOpportunity.interestSignal).toBeCloseTo(62.5);
    expect(props.lgOpportunity.portfolioFit).toBe(70);
    expect(props.commentCount).toBe(2);
    expect(props.bookmarked).toBe(true);
  });

  it('평가 블록이 null이거나 축 점수가 null이면 해당 값들이 null로 채워진다', () => {
    const props = toInformationRightSidebarProps(
      {
        ...SEED_POOL_MOCK_BLOCK_DETAIL,
        customerEvidence: null,
        market: null,
        lgOpportunity: null,
      },
      false,
      comments
    );

    expect(props.market).toEqual({
      currentSize: null,
      recentGrowth: null,
      forecastCagr: null,
      historicalCagr: null,
    });
    expect(props.customerOpportunity.score).toBeNull();
    expect(props.customerOpportunity.problemExperience).toBeNull();
    expect(props.lgOpportunity.score).toBeNull();
  });

  it('market이 있으면 시장성 상세용 marketDetail로 매핑한다', () => {
    const props = toInformationRightSidebarProps(
      SEED_POOL_MOCK_BLOCK_DETAIL,
      false,
      comments
    );

    expect(props.marketDetail).toEqual({
      score: 77.5,
      growthTrendLabel: '급가속',
      growthRateChangePp: 5.7,
      series: SEED_POOL_MOCK_BLOCK_DETAIL.market?.series,
      scopeType: 'adjacent',
      scopeLabel: '인접 시장 참고',
      geography: '글로벌',
      currency: 'USD',
      baseYear: 2025,
    });
  });

  it('lgOpportunity가 있으면 LG 기회도 상세용 lgOpportunityDetail로 매핑한다', () => {
    const props = toInformationRightSidebarProps(
      SEED_POOL_MOCK_BLOCK_DETAIL,
      false,
      comments
    );

    expect(props.lgOpportunityDetail).toEqual({
      customerTask: '실내 바닥 정리 및 자율 위생 관리',
      business: '리빙솔루션',
      relatedProducts:
        SEED_POOL_MOCK_BLOCK_DETAIL.lgOpportunity?.relatedProducts,
      relatedTechnologies:
        SEED_POOL_MOCK_BLOCK_DETAIL.lgOpportunity?.relatedTechnologies,
      internalChecks: SEED_POOL_MOCK_BLOCK_DETAIL.lgOpportunity?.internalChecks,
    });
  });

  it('lgOpportunity가 null이면 lgOpportunityDetail은 undefined다', () => {
    const props = toInformationRightSidebarProps(
      { ...SEED_POOL_MOCK_BLOCK_DETAIL, lgOpportunity: null },
      false,
      comments
    );

    expect(props.lgOpportunityDetail).toBeUndefined();
  });

  it('market이 null이면 marketDetail은 undefined다', () => {
    const props = toInformationRightSidebarProps(
      { ...SEED_POOL_MOCK_BLOCK_DETAIL, market: null },
      false,
      comments
    );

    expect(props.marketDetail).toBeUndefined();
  });

  it('점수·성장 추이·성장률 변화가 null이면 null 그대로 전달한다', () => {
    const props = toInformationRightSidebarProps(
      {
        ...SEED_POOL_MOCK_BLOCK_DETAIL,
        market: {
          ...(SEED_POOL_MOCK_BLOCK_DETAIL.market as BlockMarket),
          score: null,
          growthTrendLabel: null,
          growthRateChangePp: null,
        },
      },
      false,
      comments
    );

    expect(props.marketDetail?.score).toBeNull();
    expect(props.marketDetail?.growthTrendLabel).toBeNull();
    expect(props.marketDetail?.growthRateChangePp).toBeNull();
  });

  describe('customerOpportunityDetail', () => {
    const customerEvidence =
      SEED_POOL_MOCK_BLOCK_DETAIL.customerEvidence as CustomerEvidence;
    const toDetail = (evidence: CustomerEvidence) =>
      toInformationRightSidebarProps(
        { ...SEED_POOL_MOCK_BLOCK_DETAIL, customerEvidence: evidence },
        false,
        comments
      ).customerOpportunityDetail;

    it('항목별 평가는 응답 축 순서와 무관하게 고정 순서·라벨로 나온다', () => {
      const detail = toDetail({
        ...customerEvidence,
        axes: [...customerEvidence.axes].reverse(),
      });

      expect(detail?.axes.map((axis) => axis.label)).toEqual([
        '문제 경험',
        '관심 신호',
        '제품 등장',
        '해결 가능성',
        '구매 · 사용 행동',
      ]);
      expect(detail?.axes[0].score).toBeCloseTo(75);
      expect(detail?.axes[3].score).toBeCloseTo(80);
      expect(detail?.axes[0].reason).toBe(customerEvidence.axes[0].reason);
    });

    it('응답에 없는 축은 행에서 생략한다', () => {
      const detail = toDetail({
        ...customerEvidence,
        axes: customerEvidence.axes.filter((axis) => axis.name !== '제품 등장'),
      });

      expect(detail?.axes.map((axis) => axis.label)).not.toContain('제품 등장');
      expect(detail?.axes).toHaveLength(4);
    });

    it('근거 본문은 summary(없으면 title)를 쓰고 날짜는 "."으로 구분하며 null은 그대로 둔다', () => {
      const detail = toDetail({
        ...customerEvidence,
        evidence: [
          {
            title: '제목 A',
            summary: '요약 A',
            date: '2026-09-01',
            url: 'https://example.com/a',
            sourceType: 'BLOG_REVIEW',
            displayGroup: 'USER_REVIEW',
          },
          {
            title: '제목 B',
            summary: null,
            date: null,
            url: null,
            sourceType: null,
            displayGroup: null,
          },
        ],
      });

      expect(detail?.evidence).toEqual([
        {
          text: '요약 A',
          date: '2026.09.01',
          url: 'https://example.com/a',
          sourceType: 'review',
        },
        { text: '제목 B', date: null, url: null, sourceType: undefined },
      ]);
    });

    it('근거의 displayGroup을 칩 종류로 매핑하고, null(legacy)이면 비운다', () => {
      const item = {
        title: '제목',
        summary: null,
        date: null,
        url: null,
        sourceType: null,
      } as const;
      const detail = toDetail({
        ...customerEvidence,
        evidence: [
          { ...item, displayGroup: 'COMMUNITY' },
          { ...item, displayGroup: 'USER_REVIEW' },
          { ...item, displayGroup: 'PRODUCT_ARTICLE' },
          { ...item, displayGroup: 'TECHNICAL' },
          { ...item, displayGroup: 'MARKET' },
          { ...item, displayGroup: null },
        ],
      });

      expect(detail?.evidence.map((e) => e.sourceType)).toEqual([
        'community',
        'review',
        'article',
        'technical',
        'market',
        undefined,
      ]);
    });

    it('customerEvidence가 null이면 customerOpportunityDetail은 undefined다', () => {
      const props = toInformationRightSidebarProps(
        { ...SEED_POOL_MOCK_BLOCK_DETAIL, customerEvidence: null },
        false,
        comments
      );

      expect(props.customerOpportunityDetail).toBeUndefined();
    });

    it('출처 종류별 건수는 sourceCounts의 그룹별 count를 쓴다', () => {
      const detail = toInformationRightSidebarProps(
        SEED_POOL_MOCK_BLOCK_DETAIL,
        false,
        comments
      ).customerOpportunityDetail;

      expect(detail?.sourceCounts).toEqual({
        community: 8,
        review: 5,
        article: 1,
        technical: 0,
        market: 0,
      });
    });

    it('sourceCounts에 없는 그룹은 0건으로 둔다', () => {
      const detail = toDetail({
        ...customerEvidence,
        sourceCounts: customerEvidence.sourceCounts.filter(
          (group) => group.displayGroup !== 'USER_REVIEW'
        ),
      });

      expect(detail?.sourceCounts).toEqual({
        community: 8,
        review: 0,
        article: 1,
        technical: 0,
        market: 0,
      });
    });
  });
});

describe('getBlockProductLabel', () => {
  it('keywords[1]을 제품명 라벨로 반환한다', () => {
    expect(getBlockProductLabel(BLOCK_ITEM)).toBe('소형 송풍 모듈');
  });

  it('keywords가 하나뿐이면 undefined를 반환한다', () => {
    expect(
      getBlockProductLabel({ ...BLOCK_ITEM, keywords: ['not_comparable'] })
    ).toBeUndefined();
  });
});
