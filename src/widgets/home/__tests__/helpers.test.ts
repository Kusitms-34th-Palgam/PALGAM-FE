import type { ChannelCategoryHeatmapResponse } from '@/types/dashboard/channelCategoryHeatmap';
import {
  isValidChannelCategoryHeatmap,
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

describe('isValidChannelCategoryHeatmap', () => {
  it('모든 row의 cells 길이가 동일하고 rows가 비어있지 않으면 true를 반환한다', () => {
    const data: ChannelCategoryHeatmapResponse['data'] = {
      rows: [
        {
          megaTrend: '뷰티',
          cells: [
            { channel: '유튜브', count: 3 },
            { channel: '인스타그램', count: 5 },
          ],
          rowTotal: 8,
        },
        {
          megaTrend: '푸드',
          cells: [
            { channel: '유튜브', count: 1 },
            { channel: '인스타그램', count: 2 },
          ],
          rowTotal: 3,
        },
      ],
      columnTotals: [
        { channel: '유튜브', total: 4 },
        { channel: '인스타그램', total: 7 },
      ],
    };

    expect(isValidChannelCategoryHeatmap(data)).toBe(true);
  });

  it('rows가 빈 배열이면 false를 반환한다', () => {
    const data: ChannelCategoryHeatmapResponse['data'] = {
      rows: [],
      columnTotals: [],
    };

    expect(isValidChannelCategoryHeatmap(data)).toBe(false);
  });

  it('row마다 cells 길이가 다르면(ragged) false를 반환한다', () => {
    const data: ChannelCategoryHeatmapResponse['data'] = {
      rows: [
        {
          megaTrend: '뷰티',
          cells: [
            { channel: '유튜브', count: 3 },
            { channel: '인스타그램', count: 5 },
          ],
          rowTotal: 8,
        },
        {
          megaTrend: '푸드',
          cells: [{ channel: '유튜브', count: 1 }],
          rowTotal: 1,
        },
      ],
      columnTotals: [
        { channel: '유튜브', total: 4 },
        { channel: '인스타그램', total: 5 },
      ],
    };

    expect(isValidChannelCategoryHeatmap(data)).toBe(false);
  });
});
