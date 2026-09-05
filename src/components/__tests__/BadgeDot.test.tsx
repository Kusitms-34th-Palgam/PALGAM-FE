import { render } from '@testing-library/react';
import { BadgeDot } from '@/components/BadgeDot';

describe('BadgeDot', () => {
  it('props 생략 시 기본값(red)으로 렌더된다', () => {
    const { container } = render(<BadgeDot />);
    const dot = container.firstElementChild as HTMLElement;

    expect(dot.className).toContain('bg-foreground-primary');
  });

  it('color="light"이면 light 배경 클래스가 적용된다', () => {
    const { container } = render(<BadgeDot color="light" />);
    const dot = container.firstElementChild as HTMLElement;

    expect(dot.className).toContain('bg-background-normal');
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(<BadgeDot className="custom-class" />);
    const dot = container.firstElementChild as HTMLElement;

    expect(dot.className).toContain('custom-class');
  });
});
