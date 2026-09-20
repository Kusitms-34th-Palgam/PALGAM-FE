import { render, screen } from '@testing-library/react';
import { AnimatedContent } from '@/components/effects/AnimatedContent';

describe('AnimatedContent', () => {
  it('children과 className을 그대로 렌더한다', () => {
    render(
      <AnimatedContent className="custom-class">
        <p>내용</p>
      </AnimatedContent>
    );

    expect(screen.getByText('내용').parentElement).toHaveClass('custom-class');
  });

  it('마운트 직후 투명한 상태에서 시작한다', () => {
    render(
      <AnimatedContent>
        <p>내용</p>
      </AnimatedContent>
    );

    expect(screen.getByText('내용').parentElement).toHaveStyle({
      opacity: '0',
    });
  });

  it('disabled면 애니메이션 없이 즉시 표시된다', () => {
    render(
      <AnimatedContent disabled>
        <p>내용</p>
      </AnimatedContent>
    );

    expect(screen.getByText('내용').parentElement).not.toHaveStyle({
      opacity: '0',
    });
  });

  it('prefers-reduced-motion이면 애니메이션 없이 즉시 표시된다', () => {
    vi.stubGlobal('matchMedia', () => ({ matches: true }));

    render(
      <AnimatedContent>
        <p>내용</p>
      </AnimatedContent>
    );

    expect(screen.getByText('내용').parentElement).not.toHaveStyle({
      opacity: '0',
    });

    vi.unstubAllGlobals();
  });
});
