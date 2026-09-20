import { render, screen, waitFor } from '@testing-library/react';
import { FoldText } from '@/components/effects/FoldText';

const getPieces = (container: HTMLElement) =>
  Array.from(container.querySelectorAll('[data-fold-piece]'));

describe('FoldText', () => {
  it('스크린리더용 텍스트에 전체 문장이 그대로 들어간다', () => {
    render(<FoldText text="은우님, Good Morning!" />);

    expect(screen.getByText('은우님, Good Morning!')).toHaveClass('sr-only');
  });

  it('시각용 영역은 aria-hidden이고 글자 수만큼 조각이 생긴다', () => {
    const { container } = render(<FoldText text="안녕하세요" />);

    const pieces = getPieces(container);
    expect(pieces).toHaveLength(5);
    expect(pieces[0].closest('[aria-hidden="true"]')).not.toBeNull();
  });

  it('공백은 nbsp로 렌더되어 접히는 동안에도 사라지지 않는다', () => {
    const { container } = render(<FoldText text="a b" />);

    expect(getPieces(container).map((piece) => piece.textContent)).toEqual([
      'a',
      ' ',
      'b',
    ]);
  });

  it('className이 루트에 병합되고 text가 바뀌면 새 글자로 다시 그려진다', () => {
    const { container, rerender } = render(
      <FoldText text="ab" className="text-red-500" />
    );
    expect(container.firstElementChild).toHaveClass(
      'inline-block',
      'text-red-500'
    );
    expect(getPieces(container)).toHaveLength(2);

    rerender(<FoldText text="abcd" className="text-red-500" />);

    expect(getPieces(container)).toHaveLength(4);
  });

  it.each(['a', 'ab', '가나다라마바사아자차카타파하'])(
    '글자 수(%s)와 무관하게 totalDuration 안에 모든 조각이 나타난다',
    async (text) => {
      const { container } = render(
        <FoldText text={text} duration={0.1} totalDuration={0.3} />
      );

      await waitFor(() =>
        getPieces(container).forEach((piece) =>
          expect((piece as HTMLElement).style.opacity).toBe('1')
        )
      );
    }
  );
});
