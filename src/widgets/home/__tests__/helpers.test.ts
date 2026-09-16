import {
  toMetricCardProps,
  toScoreDistributionCounts,
} from '@/widgets/home/helpers';

describe('toMetricCardProps', () => {
  it('weekOverWeekChange가 양수이면 up 방향과 절대값 count를 반환한다', () => {
    expect(toMetricCardProps(10, 3)).toEqual({
      value: 10,
      rankChangeDirection: 'up',
      rankChangeCount: 3,
    });
  });

  it('weekOverWeekChange가 음수이면 down 방향과 절대값 count를 반환한다', () => {
    expect(toMetricCardProps(10, -3)).toEqual({
      value: 10,
      rankChangeDirection: 'down',
      rankChangeCount: 3,
    });
  });

  it('weekOverWeekChange가 0이면 none 방향을 반환한다', () => {
    expect(toMetricCardProps(10, 0)).toEqual({
      value: 10,
      rankChangeDirection: 'none',
      rankChangeCount: 0,
    });
  });
});

describe('toScoreDistributionCounts', () => {
  it('level-count 쌍을 (level-1) 인덱스에 매핑하고 누락된 level은 0으로 유지한다', () => {
    expect(
      toScoreDistributionCounts([
        { level: 2, count: 5 },
        { level: 5, count: 9 },
      ])
    ).toEqual([0, 5, 0, 0, 9]);
  });
});
