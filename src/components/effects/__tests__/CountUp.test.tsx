import { render, screen, waitFor } from '@testing-library/react';
import { CountUp } from '@/components/effects/CountUp';

// 등록된 콜백을 저장해 두었다가 테스트에서 뷰포트 진입을 직접 발생시킨다
let enterViewport: () => void;

beforeEach(() => {
  class TriggerableIntersectionObserver {
    constructor(callback: IntersectionObserverCallback) {
      enterViewport = () =>
        callback(
          [{ isIntersecting: true } as IntersectionObserverEntry],
          this as unknown as IntersectionObserver
        );
    }
    observe() {}
    unobserve() {}
    disconnect() {}
  }
  vi.stubGlobal('IntersectionObserver', TriggerableIntersectionObserver);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const getAnimated = (container: HTMLElement) =>
  container.querySelector('[aria-hidden="true"]') as HTMLElement;

describe('CountUp', () => {
  it('스크린리더용 텍스트에 최종 값이 그대로 들어간다', () => {
    render(<CountUp to={128} />);

    expect(screen.getByText('128')).toHaveClass('sr-only');
  });

  it('뷰포트에 들어오기 전에는 시각용 영역이 from 값에서 멈춰 있다', () => {
    const { container } = render(<CountUp to={128} from={10} />);

    expect(getAnimated(container)).toHaveTextContent('10');
  });

  it('뷰포트에 들어오면 to 값까지 센다', async () => {
    const { container } = render(<CountUp to={10} duration={0.1} />);

    enterViewport();

    // 스프링이 과감쇠라 정수 반올림으로 최종값에 안착하기까지 duration보다 오래 걸린다
    await waitFor(
      () => expect(getAnimated(container)).toHaveTextContent('10'),
      {
        timeout: 4000,
      }
    );
  });

  it('className이 루트에 병합된다', () => {
    const { container } = render(<CountUp to={1} className="text-red-500" />);

    expect(container.firstElementChild).toHaveClass(
      'inline-block',
      'text-red-500'
    );
  });
});
