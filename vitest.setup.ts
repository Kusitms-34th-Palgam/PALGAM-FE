import '@testing-library/jest-dom/vitest';
import { server } from '@/mocks/server';

beforeAll(() => server.listen({ onUnhandledRequest: 'bypass' }));
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

// jsdom에는 ResizeObserver가 없어 이를 쓰는 컴포넌트를 렌더하면 "ResizeObserver is not defined"로 실패한다
class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver = globalThis.ResizeObserver ?? ResizeObserverStub;

// jsdom에는 IntersectionObserver가 없어 motion의 useInView(CountUp)가 throw한다. 콜백을 호출하지 않으므로 뷰포트 진입은 일어나지 않는다
class IntersectionObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.IntersectionObserver =
  globalThis.IntersectionObserver ??
  (IntersectionObserverStub as unknown as typeof IntersectionObserver);

// jsdom에는 pointer capture API가 없어 이를 쓰는 드래그 스크롤 훅을 호출하면 throw한다
HTMLElement.prototype.setPointerCapture ??= function () {};
HTMLElement.prototype.releasePointerCapture ??= function () {};

// jsdom에는 Element.scrollTo가 없어 상세 전환 시 스크롤을 맨 위로 올리는 InformationRightSidebar가 throw한다
Element.prototype.scrollTo ??= function () {};
