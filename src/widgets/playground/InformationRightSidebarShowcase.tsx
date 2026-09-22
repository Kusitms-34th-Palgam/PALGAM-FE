import { useState } from 'react';
import { InformationRightSidebar } from '@/widgets/seed-pool/InformationRightSidebar';
import type { CommentItem } from '@/widgets/seed-pool/ModalComment';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];
const PROVISIONAL_SUMMARY =
  '기존 스티머의 불편과 흡착 기능의 효용은 확인됐지만 구매 행동은 추가 검증이 필요합니다.';
const MARKET = {
  currentSize: { year: 2025, value: 2.4, unit: 'billion' as const },
  recentGrowth: 35,
  forecastCagr: 4.8,
  historicalCagr: null,
};
const MARKET_DETAIL = {
  score: 58.33,
  growthTrendLabel: null,
  growthRateChangePp: null,
  series: [
    { year: 2020, value: 1.4, unit: 'USD_BILLION' as const },
    { year: 2022, value: 1.8, unit: 'USD_BILLION' as const },
    { year: 2025, value: 2.4, unit: 'USD_BILLION' as const },
    { year: 2027, value: 2.6, unit: 'USD_BILLION' as const },
    { year: 2030, value: 3.2, unit: 'USD_BILLION' as const },
  ],
  scopeType: 'adjacent' as const,
  scopeLabel: '인접 시장 참고',
  geography: '글로벌',
  currency: 'USD',
  baseYear: 2025,
};
const CUSTOMER_OPPORTUNITY = {
  score: 38.88,
  problemExperience: 58.33,
  solvability: 50,
  purchaseBehavior: 33.33,
  interestSignal: null,
};
const EVIDENCE_TEXT = '“젖은 운동화가 하루 만에 마르지 않아 냄새가 난다.”';
const CUSTOMER_OPPORTUNITY_DETAIL = {
  axes: [
    {
      label: '문제 경험',
      score: 58.33,
      reason: '서로 다른 출처에서 건조 · 냄새 불편이 반복됐어요.',
    },
    {
      label: '관심 신호',
      score: 0,
      reason: '반복 관심도 시계열이 부족합니다.',
    },
    {
      label: '제품 등장',
      score: 50,
      reason: '유사 기능 제품 4개를 확인했습니다.',
    },
    {
      label: '해결 가능성',
      score: 50,
      reason: '면 · 폴리에스터 · 실크에서 흡착 기능 작동이 관찰됐습니다.',
    },
    {
      label: '구매 · 사용 행동',
      score: 33.33,
      reason: '구매 자기보고는 있지만 독립 거래 검증은 없습니다.',
    },
  ],
  evidence: [1, 2, 3].map((n) => ({
    text: EVIDENCE_TEXT,
    date: '2026.09.19',
    url: `https://example.com/evidence/${n}`,
    sourceType: 'community' as const,
  })),
  sourceCounts: {
    community: 8,
    review: 5,
    article: 1,
    technical: 0,
    market: 0,
  },
};
const LG_OPPORTUNITY = {
  score: 58.88,
  technologyFit: 50,
  customerChannelFit: 50,
  portfolioFit: 75,
};
const LG_OPPORTUNITY_DETAIL = {
  customerTask: '스팀을 통한 의류관리와 주름 완화',
  business: 'LG Home Appliance 의류관리',
  relatedProducts: [{ name: 'LG Styler', status: 'CONFIRMED', url: null }],
  relatedTechnologies: [
    { name: '고압 핸디 스팀', status: 'CONFIRMED', url: null },
  ],
  internalChecks: [{ type: 'TARGET_CUSTOMER', status: 'HOLD', note: null }],
};
const LATEST_COMMENT = {
  id: '1',
  nickname: '이름이름',
  date: '26.08.27',
  content:
    '내용내용내용내용내용내용내용내용내용내용내용내용내용내용내용내용 @이름이름',
};
// "전체보기"로 여는 ModalComment 표시용 — commentCount와 개수를 맞춰 실제 값처럼 보이게 한다
const COMMENTS: CommentItem[] = [
  {
    id: '1',
    name: '이름이름',
    date: '26.08.27',
    content: LATEST_COMMENT.content,
    isMine: false,
  },
  {
    id: '2',
    name: '이름다른이름',
    date: '26.08.26',
    content: '저도 이 트렌드 관심 있게 보고 있었는데 좋은 후보네요.',
    isMine: false,
  },
];

export function InformationRightSidebarShowcase() {
  const [bookmarked, setBookmarked] = useState(true);

  return (
    <div className="flex flex-wrap items-start gap-6">
      <InformationRightSidebar
        variant="trendMap"
        businessDivision="LIVING_SOLUTION"
        title="신발 전용 소형 건조기"
        priorityScore={48.29}
        provisionalSummary={PROVISIONAL_SUMMARY}
        hashtags={HASHTAGS}
        market={MARKET}
        marketDetail={MARKET_DETAIL}
        customerOpportunity={CUSTOMER_OPPORTUNITY}
        customerOpportunityDetail={CUSTOMER_OPPORTUNITY_DETAIL}
        lgOpportunity={LG_OPPORTUNITY}
        lgOpportunityDetail={LG_OPPORTUNITY_DETAIL}
        commentCount={COMMENTS.length}
        comments={COMMENTS}
        latestComment={LATEST_COMMENT}
        bookmarked={bookmarked}
        onBookmarkClick={() => setBookmarked((prev) => !prev)}
      />
    </div>
  );
}
