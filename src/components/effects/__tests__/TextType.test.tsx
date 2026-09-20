import { act, render, screen } from '@testing-library/react';
import { TextType } from '@/components/effects/TextType';

const getTyped = (container: HTMLElement) =>
  container.querySelector('[aria-hidden="true"]') as HTMLElement;

// 다음 글자 타이머는 리렌더 뒤에 걸리므로 한 틱씩 act로 진행한다
const tick = (ms: number, times: number) => {
  for (let i = 0; i < times; i++) {
    act(() => {
      vi.advanceTimersByTime(ms);
    });
  }
};

describe('TextType', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('스크린리더용 영역에 전체 문장이 처음부터 들어 있다', () => {
    render(<TextType text="은우님, Good Morning!" />);

    expect(screen.getByText('은우님, Good Morning!')).toBeInTheDocument();
  });

  it('typingSpeed마다 한 글자씩 타이핑되고 끝까지 치면 멈춘다', () => {
    const { container } = render(
      <TextType text="안녕하세요" typingSpeed={10} showCursor={false} />
    );
    expect(getTyped(container).textContent).toBe('');

    tick(10, 2);
    expect(getTyped(container).textContent).toBe('안녕');

    tick(10, 10);
    expect(getTyped(container).textContent).toBe('안녕하세요');
  });

  it('text가 바뀌면 처음부터 다시 타이핑한다', () => {
    const { container, rerender } = render(
      <TextType text="가나다" typingSpeed={10} showCursor={false} />
    );
    tick(10, 5);
    expect(getTyped(container).textContent).toBe('가나다');

    rerender(<TextType text="라마" typingSpeed={10} showCursor={false} />);
    expect(getTyped(container).textContent).toBe('');

    tick(10, 1);
    expect(getTyped(container).textContent).toBe('라');
  });

  it('showCursor가 true일 때만 커서가 그려진다', () => {
    const { container, rerender } = render(<TextType text="a" />);
    expect(getTyped(container)).toHaveTextContent('|');

    rerender(<TextType text="a" showCursor={false} />);
    expect(getTyped(container)).not.toHaveTextContent('|');
  });

  it('모션 감소 설정이면 타이핑 없이 전체 문장이 바로 보인다', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    const { container } = render(
      <TextType text="안녕하세요" showCursor={false} />
    );

    expect(getTyped(container)).toHaveTextContent('안녕하세요');
  });

  it('className이 루트에 병합된다', () => {
    const { container } = render(
      <TextType text="a" className="text-red-500" />
    );

    expect(container.firstElementChild).toHaveClass(
      'inline-block',
      'text-red-500'
    );
  });
});
