import { act, render, screen } from '@testing-library/react';
import { useFitScale } from '@/hooks/useFitScale';

class ResizeObserverStub {
  static instances: ResizeObserverStub[] = [];
  callback: ResizeObserverCallback;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    ResizeObserverStub.instances.push(this);
  }

  observe() {}
  unobserve() {}
  disconnect() {}

  trigger() {
    this.callback([], this as unknown as ResizeObserver);
  }
}

function stubSize(
  el: HTMLElement,
  size: {
    clientWidth?: number;
    clientHeight?: number;
    offsetWidth?: number;
    offsetHeight?: number;
  }
) {
  Object.entries(size).forEach(([key, value]) => {
    Object.defineProperty(el, key, { value, configurable: true });
  });
}

function triggerResize() {
  act(() => {
    ResizeObserverStub.instances.at(-1)?.trigger();
  });
}

function Harness() {
  const { containerRef, contentRef, scale } = useFitScale();
  return (
    <div data-testid="container" ref={containerRef}>
      <div data-testid="content" ref={contentRef} />
      <span data-testid="scale">{scale}</span>
    </div>
  );
}

function readScale() {
  return Number(screen.getByTestId('scale').textContent);
}

describe('useFitScale', () => {
  beforeEach(() => {
    ResizeObserverStub.instances = [];
    vi.stubGlobal('ResizeObserver', ResizeObserverStub);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('컨텐츠가 컨테이너보다 작으면 scale은 1로 유지된다', () => {
    render(<Harness />);
    stubSize(screen.getByTestId('container'), {
      clientWidth: 400,
      clientHeight: 400,
    });
    stubSize(screen.getByTestId('content'), {
      offsetWidth: 200,
      offsetHeight: 100,
    });
    triggerResize();
    expect(readScale()).toBe(1);
  });

  it('컨텐츠가 가로로 더 클 때 가로 비율이 선택된다', () => {
    render(<Harness />);
    stubSize(screen.getByTestId('container'), {
      clientWidth: 400,
      clientHeight: 400,
    });
    stubSize(screen.getByTestId('content'), {
      offsetWidth: 800,
      offsetHeight: 400,
    });
    triggerResize();
    expect(readScale()).toBe(0.5);
  });

  it('컨텐츠가 세로로 더 클 때 세로 비율이 선택된다', () => {
    render(<Harness />);
    stubSize(screen.getByTestId('container'), {
      clientWidth: 400,
      clientHeight: 400,
    });
    stubSize(screen.getByTestId('content'), {
      offsetWidth: 400,
      offsetHeight: 800,
    });
    triggerResize();
    expect(readScale()).toBe(0.5);
  });

  it('컨텐츠 크기가 0이 되면 재계산을 건너뛰고 이전 scale이 유지된다', () => {
    render(<Harness />);
    const container = screen.getByTestId('container');
    const content = screen.getByTestId('content');

    stubSize(container, { clientWidth: 400, clientHeight: 400 });
    stubSize(content, { offsetWidth: 800, offsetHeight: 400 });
    triggerResize();
    expect(readScale()).toBe(0.5);

    stubSize(content, { offsetWidth: 0, offsetHeight: 0 });
    triggerResize();
    expect(readScale()).toBe(0.5);
  });

  it('컨테이너 크기가 0이면 scale은 0이 된다', () => {
    render(<Harness />);
    stubSize(screen.getByTestId('container'), {
      clientWidth: 0,
      clientHeight: 0,
    });
    stubSize(screen.getByTestId('content'), {
      offsetWidth: 400,
      offsetHeight: 400,
    });
    triggerResize();
    expect(readScale()).toBe(0);
  });
});
