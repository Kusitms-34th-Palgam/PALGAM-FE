import { render, screen } from '@testing-library/react';
import { WeeklySummary } from '@/widgets/home/WeeklySummary';

describe('WeeklySummary', () => {
  it('기본 props로 렌더 시 WeeklyInsight 텍스트·고정 배지 3종·TrendScoreDistribution 타이틀이 모두 렌더된다', () => {
    render(
      <WeeklySummary
        weeklyInsightProps={{
          title: '주간 인사이트',
          description: '이번 주 트렌드 요약',
        }}
        newSignalProps={{
          value: 12,
          rankChangeDirection: 'up',
          rankChangeCount: 1,
        }}
        risingSignalProps={{
          value: 34,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        }}
        highScoreSignalProps={{
          value: 56,
          rankChangeDirection: 'up',
          rankChangeCount: 3,
        }}
        trendScoreDistributionProps={{ counts: [1, 2, 3, 4, 5] }}
      />
    );

    expect(screen.getByText('주간 인사이트')).toBeInTheDocument();
    expect(screen.getByText('이번 주 트렌드 요약')).toBeInTheDocument();
    expect(screen.getByText('신규 Signal')).toBeInTheDocument();
    expect(screen.getByText('급상승 Signal')).toBeInTheDocument();
    expect(screen.getByText('고득점 Signal')).toBeInTheDocument();
    expect(screen.getByText('Trend Score 강도 분포')).toBeInTheDocument();
  });

  it('각 MetricCard에 전달된 value가 화면에 그대로 렌더된다', () => {
    render(
      <WeeklySummary
        weeklyInsightProps={{ title: '주간 인사이트', description: '요약' }}
        newSignalProps={{
          value: 12,
          rankChangeDirection: 'up',
          rankChangeCount: 1,
        }}
        risingSignalProps={{
          value: 34,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        }}
        highScoreSignalProps={{
          value: 56,
          rankChangeDirection: 'up',
          rankChangeCount: 3,
        }}
        trendScoreDistributionProps={{ counts: [1, 2, 3, 4, 5] }}
      />
    );

    expect(screen.getByText('12')).toBeInTheDocument();
    expect(screen.getByText('34')).toBeInTheDocument();
    expect(screen.getByText('56')).toBeInTheDocument();
  });

  it('trendScoreDistributionProps.counts 값이 각 단계 레이블과 함께 그대로 렌더된다', () => {
    render(
      <WeeklySummary
        weeklyInsightProps={{ title: '주간 인사이트', description: '요약' }}
        newSignalProps={{
          value: 12,
          rankChangeDirection: 'up',
          rankChangeCount: 1,
        }}
        risingSignalProps={{
          value: 34,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        }}
        highScoreSignalProps={{
          value: 56,
          rankChangeDirection: 'up',
          rankChangeCount: 3,
        }}
        trendScoreDistributionProps={{ counts: [10, 20, 30, 25, 15] }}
      />
    );

    expect(screen.getByText('1단계 · 10')).toBeInTheDocument();
    expect(screen.getByText('2단계 · 20')).toBeInTheDocument();
    expect(screen.getByText('3단계 · 30')).toBeInTheDocument();
    expect(screen.getByText('4단계 · 25')).toBeInTheDocument();
    expect(screen.getByText('5단계 · 15')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 최상위 wrapper에 병합된다', () => {
    const { container } = render(
      <WeeklySummary
        className="custom-class"
        weeklyInsightProps={{ title: '주간 인사이트', description: '요약' }}
        newSignalProps={{
          value: 12,
          rankChangeDirection: 'up',
          rankChangeCount: 1,
        }}
        risingSignalProps={{
          value: 34,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        }}
        highScoreSignalProps={{
          value: 56,
          rankChangeDirection: 'up',
          rankChangeCount: 3,
        }}
        trendScoreDistributionProps={{ counts: [1, 2, 3, 4, 5] }}
      />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
  });

  it('counts=[0,0,0,0,0], value=0, rankChangeCount=0 조합에도 에러 없이 모든 요소가 렌더된다', () => {
    render(
      <WeeklySummary
        weeklyInsightProps={{ title: '주간 인사이트', description: '요약' }}
        newSignalProps={{
          value: 0,
          rankChangeDirection: 'none',
          rankChangeCount: 0,
        }}
        risingSignalProps={{
          value: 0,
          rankChangeDirection: 'none',
          rankChangeCount: 0,
        }}
        highScoreSignalProps={{
          value: 0,
          rankChangeDirection: 'none',
          rankChangeCount: 0,
        }}
        trendScoreDistributionProps={{ counts: [0, 0, 0, 0, 0] }}
      />
    );

    expect(screen.getAllByText('0').length).toBeGreaterThan(0);
    expect(screen.getByText('1단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('2단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('3단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('4단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('5단계 · 0')).toBeInTheDocument();
  });

  it('title·description이 빈 문자열이어도 에러 없이 렌더된다', () => {
    render(
      <WeeklySummary
        weeklyInsightProps={{ title: '', description: '' }}
        newSignalProps={{
          value: 12,
          rankChangeDirection: 'up',
          rankChangeCount: 1,
        }}
        risingSignalProps={{
          value: 34,
          rankChangeDirection: 'up',
          rankChangeCount: 2,
        }}
        highScoreSignalProps={{
          value: 56,
          rankChangeDirection: 'up',
          rankChangeCount: 3,
        }}
        trendScoreDistributionProps={{ counts: [1, 2, 3, 4, 5] }}
      />
    );

    expect(screen.getByText('신규 Signal')).toBeInTheDocument();
    expect(screen.getByText('Trend Score 강도 분포')).toBeInTheDocument();
  });
});
