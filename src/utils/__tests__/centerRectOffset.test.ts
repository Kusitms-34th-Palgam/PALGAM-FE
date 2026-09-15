import { centerRectOffset } from '@/utils/centerRectOffset';

describe('centerRectOffset', () => {
  it('target이 이미 container 중앙이면 오프셋은 0이다', () => {
    const container = { left: 0, top: 0, width: 1000, height: 800 };
    const target = { left: 450, top: 350, width: 100, height: 100 };

    expect(centerRectOffset(container, target)).toEqual({ dx: 0, dy: 0 });
  });

  it('reservedWidth를 주면 그만큼 가시 영역 중앙이 왼쪽으로 옮겨진 만큼 dx가 줄어든다', () => {
    const container = { left: 0, top: 0, width: 1000, height: 800 };
    const target = { left: 450, top: 350, width: 100, height: 100 };

    expect(centerRectOffset(container, target, 200)).toEqual({
      dx: -100,
      dy: 0,
    });
  });

  it('container·target의 left/top이 0이 아니어도 상대 위치 기준으로 계산된다', () => {
    const container = { left: 200, top: 100, width: 600, height: 400 };
    const target = { left: 700, top: 250, width: 40, height: 40 };

    // container 중앙 = (500, 300), target 중앙 = (720, 270)
    expect(centerRectOffset(container, target)).toEqual({ dx: -220, dy: 30 });
  });
});
