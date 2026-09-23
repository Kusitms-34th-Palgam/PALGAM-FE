import {
  packPositioningMap,
  placePositioningMapPreviewBlocks,
} from '@/utils/positioningMapLayout';

describe('packPositioningMap', () => {
  it('빈 배열이면 빈 배열을 반환한다', () => {
    expect(packPositioningMap([], 800, 600)).toEqual([]);
  });

  it('시장성이 높을수록 위(작은 y), LG 기회도가 높을수록 오른쪽(큰 x)에 배치한다', () => {
    const [low, high] = packPositioningMap(
      [
        {
          id: 1,
          marketabilityScore: 10,
          lgOpportunityScore: 10,
          size: 'm',
        },
        {
          id: 2,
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
        { id: 1, marketabilityScore: 50, lgOpportunityScore: 50, size: 'm' },
        { id: 2, marketabilityScore: 50, lgOpportunityScore: 50, size: 'm' },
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
        { id: 1, marketabilityScore: 0, lgOpportunityScore: 0, size: 'm' },
        {
          id: 2,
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

describe('placePositioningMapPreviewBlocks', () => {
  it('겹치지 않는 블록들은 기준 좌표를 그대로 유지한다', () => {
    const [a, b] = placePositioningMapPreviewBlocks(
      [
        { id: 1, marketActivity: 0, lgOpportunity: 0, size: 'm' },
        { id: 2, marketActivity: 1, lgOpportunity: 1, size: 'm' },
      ],
      800,
      600
    );

    // 좌우는 반지름(83)만, 위아래는 반지름 + 추가 여백(40)만큼 비운다
    expect(a).toEqual({ id: 1, x: 83, y: 477 });
    expect(b).toEqual({ id: 2, x: 717, y: 123 });
  });

  it('완전히 같은 좌표의 두 블록은 대각선으로 서로 벌어진다', () => {
    const [a, b] = placePositioningMapPreviewBlocks(
      [
        { id: 1, marketActivity: 0.5, lgOpportunity: 0.5, size: 'm' },
        { id: 2, marketActivity: 0.5, lgOpportunity: 0.5, size: 'm' },
      ],
      800,
      600
    );

    expect(a).toEqual({ id: 1, x: 400, y: 300 });
    expect(b.x).toBeGreaterThan(a.x);
    expect(b.y).toBeLessThan(a.y);
  });

  it('같은 좌표의 블록 3개는 z-order(배열 순서)대로 누적 오프셋된다', () => {
    const [first, second, third] = placePositioningMapPreviewBlocks(
      [
        { id: 1, marketActivity: 0.5, lgOpportunity: 0.5, size: 'm' },
        { id: 2, marketActivity: 0.5, lgOpportunity: 0.5, size: 'm' },
        { id: 3, marketActivity: 0.5, lgOpportunity: 0.5, size: 'm' },
      ],
      800,
      600
    );

    expect(first).toEqual({ id: 1, x: 400, y: 300 });
    expect(second.x).toBeGreaterThan(first.x);
    expect(third.x).toBeGreaterThan(second.x);
    expect(second.y).toBeLessThan(first.y);
    expect(third.y).toBeLessThan(second.y);
  });

  it('가장자리에서 겹치는 블록도 오프셋 후 캔버스 여백 안쪽에 머무른다', () => {
    const [, second] = placePositioningMapPreviewBlocks(
      [
        { id: 1, marketActivity: 0, lgOpportunity: 1, size: 'm' },
        { id: 2, marketActivity: 0, lgOpportunity: 1, size: 'm' },
      ],
      800,
      600
    );

    expect(second.x).toBeLessThanOrEqual(717);
    expect(second.y).toBeLessThan(517);
  });
});
