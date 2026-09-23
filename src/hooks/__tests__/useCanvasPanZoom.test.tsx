import { useState } from 'react';
import { fireEvent, render, screen } from '@testing-library/react';
import { useCanvasPanZoom } from '@/hooks/useCanvasPanZoom';

function Harness({
  w = 1000,
  h = 1000,
  fitRatio,
}: {
  w?: number;
  h?: number;
  fitRatio?: { width: number; height: number };
}) {
  const {
    ref,
    transform,
    reset,
    panBy,
    centerOn,
    wasDragging,
    zoomIn,
    zoomOut,
  } = useCanvasPanZoom(w, h, undefined, fitRatio);
  const [draggingText, setDraggingText] = useState('unknown');
  return (
    <div data-testid="viewport" ref={ref}>
      <span data-testid="transform">
        {transform.scale}|{transform.x}|{transform.y}
      </span>
      <span data-testid="dragging">{draggingText}</span>
      <button type="button" onClick={reset}>
        reset
      </button>
      <button type="button" onClick={() => panBy(30, -20)}>
        panBy
      </button>
      <span data-testid="target" />
      <button
        type="button"
        onClick={() =>
          centerOn(screen.getByTestId('target') as HTMLElement, 200)
        }
      >
        centerOn
      </button>
      <button
        type="button"
        onClick={() => setDraggingText(String(wasDragging.current))}
      >
        check-dragging
      </button>
      <button type="button" onClick={zoomIn}>
        zoomIn
      </button>
      <button type="button" onClick={zoomOut}>
        zoomOut
      </button>
    </div>
  );
}

function readTransform() {
  const [scale, x, y] = screen
    .getByTestId('transform')
    .textContent!.split('|')
    .map(Number);
  return { scale, x, y };
}

function stubRect(el: Element, width: number, height: number) {
  el.getBoundingClientRect = () =>
    ({
      width,
      height,
      left: 0,
      top: 0,
      right: width,
      bottom: height,
      x: 0,
      y: 0,
      toJSON: () => ({}),
    }) as DOMRect;
}

describe('useCanvasPanZoom', () => {
  it('초기 transform은 scale 1, x 0, y 0이다 (뷰포트 크기를 못 재면 fit은 no-op)', () => {
    render(<Harness />);
    expect(readTransform()).toEqual({ scale: 1, x: 0, y: 0 });
  });

  it('fitRatio를 주면 reset() 시 그 비율로 뷰포트에 맞춘다', () => {
    render(
      <Harness w={2000} h={1000} fitRatio={{ width: 0.96, height: 0.85 }} />
    );
    stubRect(screen.getByTestId('viewport'), 1000, 1000);

    fireEvent.click(screen.getByText('reset'));

    // min(1000*0.96/2000, 1000*0.85/1000) — 기본 비율(0.9)이면 0.45가 된다
    expect(readTransform().scale).toBeCloseTo(0.48);
  });

  it('Alt 없는 휠은 transform을 바꾸지 않는다', () => {
    render(<Harness />);
    fireEvent.wheel(screen.getByTestId('viewport'), {
      deltaY: -200,
      altKey: false,
    });
    expect(readTransform()).toEqual({ scale: 1, x: 0, y: 0 });
  });

  it('Alt+휠을 위로 굴리면 scale이 커진다', () => {
    render(<Harness />);
    fireEvent.wheel(screen.getByTestId('viewport'), {
      deltaY: -100,
      altKey: true,
      clientX: 0,
      clientY: 0,
    });
    expect(readTransform().scale).toBeGreaterThan(1);
  });

  it('Alt+휠 확대 후에도 커서 아래 지점이 화면상 같은 위치에 남는다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    stubRect(viewport, 1000, 1000);
    // 뷰포트 중심(500,500) 기준 커서 오프셋
    const px = 250 - 500;
    const py = 700 - 500;

    fireEvent.wheel(viewport, {
      deltaY: -240,
      altKey: true,
      clientX: 250,
      clientY: 700,
    });

    // 초기 transform이 identity라 커서 아래 월드 좌표는 (px, py).
    // 변환 후 screen = scale·world + translate 가 다시 (px, py)여야 한다.
    const { scale, x, y } = readTransform();
    expect(scale * px + x).toBeCloseTo(px);
    expect(scale * py + y).toBeCloseTo(py);
  });

  it('Alt+휠 확대를 반복해도 scale은 2를 넘지 않는다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    for (let i = 0; i < 6; i++) {
      fireEvent.wheel(viewport, { deltaY: -600, altKey: true });
    }
    expect(readTransform().scale).toBe(2);
  });

  it('Alt+휠 축소를 반복해도 scale은 0.2 미만으로 내려가지 않는다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    for (let i = 0; i < 6; i++) {
      fireEvent.wheel(viewport, { deltaY: 600, altKey: true });
    }
    expect(readTransform().scale).toBe(0.2);
  });

  it('포인터 드래그로 이동한 만큼 transform.x/y가 움직인다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 140, clientY: 180 });
    fireEvent.pointerUp(viewport, { pointerId: 1 });
    expect(readTransform()).toMatchObject({ x: 40, y: 80 });
  });

  it('임계값 미만에서 캔버스 밖 release로 pointerup을 놓쳐도 다음 move에서 팬 상태가 풀린다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    // 임계값 미만 이동(캡처 없음) → 밖에서 버튼 뗌 → pointerup 못 받음 → 버튼 없이 다시 이동
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 101, clientY: 101 });
    fireEvent.pointerMove(viewport, { buttons: 0, clientX: 400, clientY: 400 });
    fireEvent.pointerMove(viewport, { buttons: 0, clientX: 300, clientY: 300 });
    expect(readTransform()).toEqual({ scale: 1, x: 0, y: 0 });
  });

  it('포인터 down 없이 move만 하면 transform은 그대로다', () => {
    render(<Harness />);
    fireEvent.pointerMove(screen.getByTestId('viewport'), {
      clientX: 200,
      clientY: 200,
    });
    expect(readTransform()).toEqual({ scale: 1, x: 0, y: 0 });
  });

  it('임계값(4px) 미만으로 움직이면 팬으로 처리하지 않는다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 102, clientY: 101 });
    fireEvent.pointerUp(viewport, { pointerId: 1 });
    expect(readTransform()).toEqual({ scale: 1, x: 0, y: 0 });
  });

  it('드래그로 이동시킨 뒤 reset()하면 팬이 원점으로 돌아간다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    stubRect(viewport, 1200, 900);

    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 0,
      clientY: 0,
    });
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 50, clientY: 50 });
    fireEvent.pointerUp(viewport, { pointerId: 1 });
    expect(readTransform()).toMatchObject({ x: 50, y: 50 });

    fireEvent.click(screen.getByText('reset'));
    const after = readTransform();
    expect(after.x).toBe(0);
    expect(after.y).toBe(0);
    expect(after.scale).toBeLessThan(1);
  });

  it('팬 이동 후 콘텐츠 크기가 바뀌어도 fit이 다시 돌지 않아 팬이 유지된다', () => {
    const { rerender } = render(<Harness w={1000} h={1000} />);
    const viewport = screen.getByTestId('viewport');
    stubRect(viewport, 1200, 900);

    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 0,
      clientY: 0,
    });
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 50, clientY: 50 });
    fireEvent.pointerUp(viewport, { pointerId: 1 });
    expect(readTransform()).toMatchObject({ x: 50, y: 50 });

    rerender(<Harness w={1000} h={1400} />);
    expect(readTransform()).toMatchObject({ x: 50, y: 50 });
  });

  it('panBy(dx, dy)를 호출하면 scale과 무관하게 x/y가 그만큼 더해진다', () => {
    render(<Harness />);
    fireEvent.click(screen.getByText('panBy'));
    expect(readTransform()).toMatchObject({ x: 30, y: -20 });
  });

  it('centerOn(target, reservedWidth)은 target을 예약 폭을 뺀 가시 영역 중앙으로 옮긴다', () => {
    render(<Harness />);
    stubRect(screen.getByTestId('viewport'), 800, 600);
    stubRect(screen.getByTestId('target'), 100, 100);
    fireEvent.click(screen.getByText('centerOn'));
    // dx = (800-200)/2 - 50, dy = 600/2 - 50
    expect(readTransform()).toMatchObject({ x: 250, y: 250 });
  });

  it('임계값 미만으로 움직이면 wasDragging은 false로 유지된다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 102, clientY: 101 });
    fireEvent.pointerUp(viewport, { pointerId: 1 });

    fireEvent.click(screen.getByText('check-dragging'));
    expect(screen.getByTestId('dragging')).toHaveTextContent('false');
  });

  it('임계값 이상으로 움직이면 wasDragging이 true가 되고 pointerup 후에도 유지된다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 140, clientY: 180 });
    fireEvent.pointerUp(viewport, { pointerId: 1 });

    fireEvent.click(screen.getByText('check-dragging'));
    expect(screen.getByTestId('dragging')).toHaveTextContent('true');
  });

  it('드래그로 wasDragging이 true가 된 뒤에도 다음 pointerdown 시 false로 리셋된다', () => {
    render(<Harness />);
    const viewport = screen.getByTestId('viewport');
    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    fireEvent.pointerMove(viewport, { buttons: 1, clientX: 140, clientY: 180 });
    fireEvent.pointerUp(viewport, { pointerId: 1 });

    // 새 상호작용 시작 — 클릭(블록 상세 열기 등)이 이전 드래그로 계속 삼켜지면 안 된다
    fireEvent.pointerDown(viewport, {
      button: 0,
      pointerId: 2,
      clientX: 200,
      clientY: 200,
    });

    fireEvent.click(screen.getByText('check-dragging'));
    expect(screen.getByTestId('dragging')).toHaveTextContent('false');
  });

  it('zoomIn 호출 시 scale이 정확히 1.2배가 된다', () => {
    render(<Harness />);
    fireEvent.click(screen.getByText('zoomIn'));
    expect(readTransform().scale).toBeCloseTo(1.2);
  });

  it('zoomOut 호출 시 scale이 정확히 1/1.2배가 된다', () => {
    render(<Harness />);
    fireEvent.click(screen.getByText('zoomOut'));
    expect(readTransform().scale).toBeCloseTo(1 / 1.2);
  });

  it('zoomIn을 반복 호출해도 scale이 2를 넘지 않는다', () => {
    render(<Harness />);
    const zoomInButton = screen.getByText('zoomIn');
    for (let i = 0; i < 10; i++) {
      fireEvent.click(zoomInButton);
    }
    expect(readTransform().scale).toBe(2);
  });

  it('zoomOut을 반복 호출해도 scale이 0.2 미만으로 내려가지 않는다', () => {
    render(<Harness />);
    const zoomOutButton = screen.getByText('zoomOut');
    for (let i = 0; i < 10; i++) {
      fireEvent.click(zoomOutButton);
    }
    expect(readTransform().scale).toBe(0.2);
  });

  it('zoomIn/zoomOut은 콘텐츠 중앙을 기준으로 확대/축소돼 panBy로 이동시킨 뒤에도 x/y(팬 오프셋)는 바뀌지 않는다', () => {
    render(<Harness />);
    fireEvent.click(screen.getByText('panBy'));
    const { x, y } = readTransform();

    fireEvent.click(screen.getByText('zoomIn'));
    expect(readTransform()).toMatchObject({ x, y });

    fireEvent.click(screen.getByText('zoomOut'));
    expect(readTransform()).toMatchObject({ x, y });
  });
});
