import { render } from '@testing-library/react';
import { WeeklySummarySkeleton } from '@/widgets/home/skeleton/WeeklySummarySkeleton';

describe('WeeklySummarySkeleton', () => {
  it('className 없이 렌더하면 기본 레이아웃 클래스만 적용된다', () => {
    const { container } = render(<WeeklySummarySkeleton />);
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('flex', 'w-[638px]', 'flex-col', 'gap-0.5');
  });

  it('className 전달 시 기본 클래스와 병합되어 적용된다', () => {
    const { container } = render(
      <WeeklySummarySkeleton className="custom-class" />
    );
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('custom-class', 'flex', 'w-[638px]');
  });

  it('className이 빈 문자열이어도 기본 클래스가 유지된다', () => {
    const { container } = render(<WeeklySummarySkeleton className="" />);
    const root = container.firstChild as HTMLElement;

    expect(root).toHaveClass('flex', 'w-[638px]', 'flex-col', 'gap-0.5');
  });

  it('MetricCard 자리가 3개 반복 렌더된다', () => {
    const { container } = render(<WeeklySummarySkeleton />);

    expect(container.querySelectorAll('.overflow-clip')).toHaveLength(3);
  });

  it('ShimmerBar가 헤더 4개(제목 1 + 설명 3줄), 카드당 4개씩 3장, 푸터 2개로 총 18개 렌더된다', () => {
    const { container } = render(<WeeklySummarySkeleton />);

    expect(
      container.querySelectorAll('.bg-background-secondary-darker')
    ).toHaveLength(18);
  });
});
