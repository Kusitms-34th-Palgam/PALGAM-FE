import { render, screen, waitFor } from '@testing-library/react';
import { TextType } from '@/components/effects/TextType';

const getTyped = (container: HTMLElement) =>
  container.querySelector('[aria-hidden="true"]') as HTMLElement;

describe('TextType', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('스크린리더용 영역에 전체 문장이 처음부터 들어 있다', () => {
    render(<TextType text="은우님, Good Morning!" />);

    expect(screen.getByText('은우님, Good Morning!')).toBeInTheDocument();
  });

  it('시작하면 비어 있다가 duration 안에 문장 전체가 타이핑된다', async () => {
    const { container } = render(
      <TextType text="안녕하세요" duration={0.2} showCursor={false} />
    );
    expect(getTyped(container).textContent).toBe('');

    await waitFor(() =>
      expect(getTyped(container).textContent).toBe('안녕하세요')
    );
  });

  it('글자 수가 달라도 같은 duration 안에 끝까지 타이핑된다', async () => {
    const { container } = render(
      <>
        <TextType text="가" duration={0.2} showCursor={false} />
        <TextType
          text="가나다라마바사아자차카타파하"
          duration={0.2}
          showCursor={false}
        />
      </>
    );

    await waitFor(() => {
      const [short, long] = Array.from(
        container.querySelectorAll('[aria-hidden="true"]')
      );
      expect(short.textContent).toBe('가');
      expect(long.textContent).toBe('가나다라마바사아자차카타파하');
    });
  });

  it('text가 바뀌면 처음부터 다시 타이핑한다', async () => {
    const { container, rerender } = render(
      <TextType text="가나다" duration={0.1} showCursor={false} />
    );
    await waitFor(() => expect(getTyped(container).textContent).toBe('가나다'));

    rerender(<TextType text="라마바" duration={0.1} showCursor={false} />);
    expect(getTyped(container).textContent).toBe('');

    await waitFor(() => expect(getTyped(container).textContent).toBe('라마바'));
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
