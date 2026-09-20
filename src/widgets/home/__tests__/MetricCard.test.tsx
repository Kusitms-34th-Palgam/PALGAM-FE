import { render, screen } from '@testing-library/react';
import { MetricCard } from '@/widgets/home/MetricCard';

describe('MetricCard', () => {
  it('기본 props 전달 시 badgeText·value·"지난 주 대비" 문구가 모두 렌더된다', () => {
    render(
      <MetricCard
        badgeText="냉장고"
        value={128}
        rankChangeDirection="up"
        rankChangeCount={5}
      />
    );

    expect(screen.getByText('냉장고')).toBeInTheDocument();
    expect(screen.getByText('128')).toBeInTheDocument();
    expect(screen.getByText('지난 주 대비')).toBeInTheDocument();
  });

  it('value=0이면 "0"이 렌더된다', () => {
    render(
      <MetricCard
        badgeText="냉장고"
        value={0}
        rankChangeDirection="up"
        rankChangeCount={5}
      />
    );

    expect(screen.getByText('0', { selector: '.sr-only' })).toBeInTheDocument();
  });

  it('rankChangeCount=0이면 "0" count 텍스트가 렌더된다', () => {
    render(
      <MetricCard
        badgeText="냉장고"
        value={128}
        rankChangeDirection="up"
        rankChangeCount={0}
      />
    );

    const counts = screen.getAllByText('0');
    expect(counts.length).toBeGreaterThan(0);
  });

  it('rankChangeDirection="up"이면 count 텍스트가 렌더된다', () => {
    render(
      <MetricCard
        badgeText="냉장고"
        value={128}
        rankChangeDirection="up"
        rankChangeCount={5}
      />
    );

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('rankChangeDirection="down"이면 count 텍스트가 렌더된다', () => {
    render(
      <MetricCard
        badgeText="냉장고"
        value={128}
        rankChangeDirection="down"
        rankChangeCount={5}
      />
    );

    expect(screen.getByText('5')).toBeInTheDocument();
  });

  it('rankChangeDirection="none"이면 count 텍스트는 렌더되지 않는다', () => {
    render(
      <MetricCard
        badgeText="냉장고"
        value={128}
        rankChangeDirection="none"
        rankChangeCount={5}
      />
    );

    expect(screen.queryByText('5')).not.toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(
      <MetricCard
        badgeText="냉장고"
        value={128}
        rankChangeDirection="up"
        rankChangeCount={5}
        className="custom-class"
      />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
  });

  it('className 미전달 시 기본 레이아웃 클래스만 적용된다', () => {
    const { container } = render(
      <MetricCard
        badgeText="냉장고"
        value={128}
        rankChangeDirection="up"
        rankChangeCount={5}
      />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('bg-background-normal');
  });
});
