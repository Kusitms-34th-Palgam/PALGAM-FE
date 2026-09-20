import { packPositioningMap } from '@/utils/positioningMapLayout';

describe('packPositioningMap', () => {
  it('빈 배열이면 빈 배열을 반환한다', () => {
    expect(packPositioningMap([], 800, 600)).toEqual([]);
  });

  it('시장성이 높을수록 위(작은 y), LG 기회도가 높을수록 오른쪽(큰 x)에 배치한다', () => {
    const [low, high] = packPositioningMap(
      [
        {
          id: 'low',
          marketabilityScore: 10,
          lgOpportunityScore: 10,
          size: 'm',
        },
        {
          id: 'high',
          marketabilityScore: 90,
          lgOpportunityScore: 90,
          size: 'm',
        },
      ],
      800,
      600
    );

    expect(high.y).toBeLessThan(low.y);
    expect(high.x).toBeGreaterThan(low.x);
  });

  it('한 축의 점수가 모두 같으면 그 축은 중앙(0.5 비율)에 고정한다', () => {
    const canvasWidth = 800;
    const canvasHeight = 600;
    const [a, b] = packPositioningMap(
      [
        { id: 'a', marketabilityScore: 50, lgOpportunityScore: 50, size: 'm' },
        { id: 'b', marketabilityScore: 50, lgOpportunityScore: 50, size: 'm' },
      ],
      canvasWidth,
      canvasHeight
    );

    expect(a.x).toBe(b.x);
    expect(a.y).toBe(b.y);
    expect(a.x).toBeCloseTo(canvasWidth / 2);
    expect(a.y).toBeCloseTo(canvasHeight / 2);
  });

  it('좌표는 캔버스 여백 안쪽에 위치한다', () => {
    const placed = packPositioningMap(
      [
        { id: 'a', marketabilityScore: 0, lgOpportunityScore: 0, size: 'm' },
        {
          id: 'b',
          marketabilityScore: 100,
          lgOpportunityScore: 100,
          size: 'm',
        },
      ],
      800,
      600
    );

    for (const block of placed) {
      expect(block.x).toBeGreaterThanOrEqual(0);
      expect(block.x).toBeLessThanOrEqual(800);
      expect(block.y).toBeGreaterThanOrEqual(0);
      expect(block.y).toBeLessThanOrEqual(600);
    }
  });
});
