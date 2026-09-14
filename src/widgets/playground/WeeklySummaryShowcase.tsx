import { WeeklySummary } from '@/widgets/home/WeeklySummary';

export function WeeklySummaryShowcase() {
  return (
    <WeeklySummary
      weeklyInsightProps={{
        title: '이번 주 동향',
        description:
          '이번 주에는 소형·개인화 가전 관련 신호가 크게 증가했습니다. 특히 신발관리, 소형 식기세척, 반려동물 위생 영역에서 신규 Signal이 다수 포착되었습니다. 리빙솔루션사업부와 연결되는 고득점 Signal 8개가 새롭게 등장했습니다.',
      }}
      newSignalProps={{
        value: 32,
        rankChangeDirection: 'up',
        rankChangeCount: 2,
      }}
      risingSignalProps={{
        value: 32,
        rankChangeDirection: 'up',
        rankChangeCount: 2,
      }}
      highScoreSignalProps={{
        value: 32,
        rankChangeDirection: 'down',
        rankChangeCount: 1,
      }}
      trendScoreDistributionProps={{ counts: [30, 30, 30, 30, 30] }}
    />
  );
}
