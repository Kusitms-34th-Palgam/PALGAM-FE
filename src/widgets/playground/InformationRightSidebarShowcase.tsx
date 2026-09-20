import { useState } from 'react';
import { InformationRightSidebar } from '@/widgets/seed-pool/InformationRightSidebar';
import type { CommentItem } from '@/widgets/seed-pool/ModalComment';

const HASHTAGS = ['UV살균', '소형 송풍 모듈', '히트펌프 저온건조'];
const WHY_TRENDING = [
  '러닝·아웃도어 인구 증가로 신발 관리 니즈 확대',
  '장마철 신발 습기·냄새 관련 불편 언급 급증',
  '원룸·소형주택 증가로 신발 건조 공간 부족',
  '히트펌프 저온건조 기술 소형화',
];
const COMPETITOR_STARTUP = [
  'N사, UV살균 기능 신발건조기 출시',
  '스타트업 D, 신발 전용 미니 드라이 크라우드펀딩 목표액 320% 달성',
];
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
        score={82}
        repeatabilityScore={90}
        growthScore={85}
        sourceDiversityScore={70}
        hashtags={HASHTAGS}
        commentCount={COMMENTS.length}
        comments={COMMENTS}
        latestComment={LATEST_COMMENT}
        connectionBadgeText="기회"
        technology="히트펌프 저온건조 기술 (트롬 건조기 라인 적용 중)"
        product="없음. 신발 전용 소형 건조기 제품은 아직 없음"
        whyTrending={WHY_TRENDING}
        competitorStartup={COMPETITOR_STARTUP}
        bookmarked={bookmarked}
        onBookmarkClick={() => setBookmarked((prev) => !prev)}
      />
      <div className="h-[950px] w-[375px]">
        <InformationRightSidebar
          variant="list"
          businessDivision="LIVING_SOLUTION"
          title="신발 전용 소형 건조기"
          score={82}
          repeatabilityScore={90}
          growthScore={85}
          sourceDiversityScore={70}
          hashtags={HASHTAGS}
          commentCount={COMMENTS.length}
          comments={COMMENTS}
          latestComment={LATEST_COMMENT}
          connectionBadgeText="기회"
          technology="히트펌프 저온건조 기술 (트롬 건조기 라인 적용 중)"
          product="없음. 신발 전용 소형 건조기 제품은 아직 없음"
          whyTrending={WHY_TRENDING}
          competitorStartup={COMPETITOR_STARTUP}
          bookmarked={bookmarked}
          onBookmarkClick={() => setBookmarked((prev) => !prev)}
        />
      </div>
    </div>
  );
}
