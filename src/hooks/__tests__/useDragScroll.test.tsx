import { render, screen } from '@testing-library/react';
import { useDragScroll } from '@/hooks/useDragScroll';

function Harness() {
  const ref = useDragScroll<HTMLDivElement>();
  return <div data-testid="scroller" ref={ref} />;
}

// dispatchEvent는 cancelable 이벤트에서 preventDefault가 호출되면 false를 반환한다
function fireWheel(el: HTMLElement, deltaX: number, deltaY: number) {
  return el.dispatchEvent(
    new WheelEvent('wheel', { deltaX, deltaY, cancelable: true, bubbles: true })
  );
}

// jsdom은 레이아웃이 없어 scrollWidth/clientWidth가 항상 0이라 직접 정의해야 오버플로 여부를 흉내낼 수 있다
function setOverflow(
  el: HTMLElement,
  scrollWidth: number,
  clientWidth: number
) {
  Object.defineProperty(el, 'scrollWidth', {
    value: scrollWidth,
    configurable: true,
  });
  Object.defineProperty(el, 'clientWidth', {
    value: clientWidth,
    configurable: true,
  });
}

function firePointerDown(
  el: HTMLElement,
  clientX: number,
  button = 0,
  pointerId = 1
) {
  el.dispatchEvent(
    new PointerEvent('pointerdown', {
      clientX,
      button,
      pointerId,
      bubbles: true,
    })
  );
}

function firePointerMove(
  el: HTMLElement,
  clientX: number,
  buttons = 1,
  pointerId = 1
) {
  el.dispatchEvent(
    new PointerEvent('pointermove', {
      clientX,
      buttons,
      pointerId,
      bubbles: true,
    })
  );
}

function firePointerUp(el: HTMLElement, pointerId = 1) {
  el.dispatchEvent(new PointerEvent('pointerup', { pointerId, bubbles: true }));
}

describe('useDragScroll', () => {
  it('deltaX가 0인 wheel 이벤트는 scrollLeft를 deltaY만큼 증가시키고 preventDefault를 호출한다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    setOverflow(el, 200, 100); // max = 100
    el.scrollLeft = 50;

    const notPrevented = fireWheel(el, 0, 30);

    expect(el.scrollLeft).toBe(80);
    expect(notPrevented).toBe(false);
  });

  it('deltaX가 0이 아닌 wheel 이벤트는 무시되어 scrollLeft가 변하지 않고 preventDefault도 호출되지 않는다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    setOverflow(el, 200, 100);
    el.scrollLeft = 50;

    const notPrevented = fireWheel(el, 20, 30);

    expect(el.scrollLeft).toBe(50);
    expect(notPrevented).toBe(true);
  });

  it('가로로 넘칠 콘텐츠가 없으면 wheel 이벤트를 가로채지 않아 세로 스크롤이 그대로 동작한다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    setOverflow(el, 100, 100); // max = 0, 오버플로 없음
    el.scrollLeft = 0;

    const notPrevented = fireWheel(el, 0, 30);

    expect(el.scrollLeft).toBe(0);
    expect(notPrevented).toBe(true);
  });

  it('포인터 이동 거리가 임계값(4px) 미만이면 드래그로 인정하지 않아 scrollLeft가 변하지 않는다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    el.scrollLeft = 50;

    firePointerDown(el, 100);
    firePointerMove(el, 102); // dx = 2 < 4

    expect(el.scrollLeft).toBe(50);
  });

  it('포인터 이동 거리가 임계값 이상이면 드래그로 전환되어 setPointerCapture를 호출하고 scrollLeft를 이동 거리만큼 갱신한다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    el.setPointerCapture = vi.fn();
    el.scrollLeft = 50;

    firePointerDown(el, 100);
    firePointerMove(el, 90); // dx = -10, threshold 통과 → dragging 시작

    expect(el.setPointerCapture).toHaveBeenCalledWith(1);
    expect(el.scrollLeft).toBe(60); // origin.scrollLeft(50) - dx(-10)

    firePointerMove(el, 80); // dx = -20, 같은 origin 기준 계속 갱신

    expect(el.scrollLeft).toBe(70);
  });

  it('button이 0이 아닌 포인터다운(우클릭 등)은 무시되어 이후 이동해도 scrollLeft가 변하지 않는다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    el.scrollLeft = 50;

    firePointerDown(el, 100, 2);
    firePointerMove(el, 150, 2);

    expect(el.scrollLeft).toBe(50);
  });

  it('pointerup 이후에는 드래그 상태가 초기화되어 이후 포인터 이동에 반응하지 않는다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    el.scrollLeft = 50;

    firePointerDown(el, 100);
    firePointerMove(el, 90); // dragging 시작, scrollLeft = 60
    expect(el.scrollLeft).toBe(60);

    firePointerUp(el);
    firePointerMove(el, 70);

    expect(el.scrollLeft).toBe(60);
  });

  it('드래그 중에는 텍스트 선택이 막히고 pointerup 이후 원복된다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    el.scrollLeft = 50;

    firePointerDown(el, 100);
    firePointerMove(el, 90); // dragging 시작
    expect(el.style.userSelect).toBe('none');

    firePointerUp(el);
    expect(el.style.userSelect).toBe('');
  });

  it('pointermove 도중 buttons가 0이 되면 드래그가 즉시 종료되고 이후 이동은 무시된다', () => {
    render(<Harness />);
    const el = screen.getByTestId('scroller');
    el.scrollLeft = 50;

    firePointerDown(el, 100);
    firePointerMove(el, 90); // dragging 시작, scrollLeft = 60
    expect(el.scrollLeft).toBe(60);

    firePointerMove(el, 50, 0); // 버튼이 이미 떼진 상태 → 드래그 종료
    expect(el.scrollLeft).toBe(60);

    firePointerMove(el, 0, 1); // origin이 초기화되어 무시됨
    expect(el.scrollLeft).toBe(60);
  });
});
