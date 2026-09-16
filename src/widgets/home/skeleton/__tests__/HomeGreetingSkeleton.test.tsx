import { render, screen } from '@testing-library/react';
import { HomeGreetingSkeleton } from '@/widgets/home/skeleton/HomeGreetingSkeleton';

describe('HomeGreetingSkeleton', () => {
  it('lastVisitDate가 "마지막 방문: {값}" 형식 텍스트로 렌더된다', () => {
    render(<HomeGreetingSkeleton lastVisitDate="2024-01-01" />);

    expect(screen.getByText('마지막 방문: 2024-01-01')).toBeInTheDocument();
  });

  it('lastVisitDate가 빈 문자열이면 "마지막 방문:" 만 렌더된다', () => {
    render(<HomeGreetingSkeleton lastVisitDate="" />);

    expect(screen.getByText('마지막 방문:')).toBeInTheDocument();
  });

  it('className 없이 렌더하면 기본 레이아웃 클래스만 적용된다', () => {
    const { container } = render(
      <HomeGreetingSkeleton lastVisitDate="2024-01-01" />
    );
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('flex', 'w-full', 'items-end', 'justify-between');
  });

  it('className 전달 시 기본 클래스와 병합되어 적용된다', () => {
    const { container } = render(
      <HomeGreetingSkeleton
        lastVisitDate="2024-01-01"
        className="custom-class"
      />
    );
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('custom-class', 'flex', 'w-full');
  });

  it('ShimmerBar가 2개 렌더된다', () => {
    const { container } = render(
      <HomeGreetingSkeleton lastVisitDate="2024-01-01" />
    );

    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(2);
  });
});
