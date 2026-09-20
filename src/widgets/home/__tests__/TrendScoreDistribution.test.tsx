import { render, screen } from '@testing-library/react';
import { TrendScoreDistribution } from '@/widgets/home/TrendScoreDistribution';

describe('TrendScoreDistribution', () => {
  it('기본 counts로 5개 레벨 텍스트가 모두 "N단계 · count" 형식으로 렌더된다', () => {
    render(<TrendScoreDistribution counts={[10, 20, 30, 25, 15]} />);

    expect(screen.getByText('1단계 · 10')).toBeInTheDocument();
    expect(screen.getByText('2단계 · 20')).toBeInTheDocument();
    expect(screen.getByText('3단계 · 30')).toBeInTheDocument();
    expect(screen.getByText('4단계 · 25')).toBeInTheDocument();
    expect(screen.getByText('5단계 · 15')).toBeInTheDocument();
  });

  it('타이틀 텍스트가 렌더된다', () => {
    render(<TrendScoreDistribution counts={[10, 20, 30, 25, 15]} />);

    expect(screen.getByText('Trend Score 강도 분포')).toBeInTheDocument();
  });

  it('각 레벨 아이템의 인라인 flex 스타일이 counts 값에 비례하여 설정된다', () => {
    render(<TrendScoreDistribution counts={[10, 20, 30, 25, 15]} />);

    expect(screen.getByText('1단계 · 10').parentElement).toHaveStyle({
      flex: '10 0 0%',
    });
    expect(screen.getByText('3단계 · 30').parentElement).toHaveStyle({
      flex: '30 0 0%',
    });
  });

  it('count 값이 0인 레벨은 텍스트가 렌더되고 flex 하한(1)이 적용되어 폭이 0으로 붕괴하지 않는다', () => {
    render(<TrendScoreDistribution counts={[0, 20, 30, 25, 15]} />);

    expect(screen.getByText('1단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('1단계 · 0').parentElement).toHaveStyle({
      flex: '1 0 0%',
    });
  });

  it('여러 레벨이 동시에 0인 경우 0인 레벨과 값이 있는 레벨 모두 올바르게 렌더된다', () => {
    render(<TrendScoreDistribution counts={[0, 0, 5, 0, 0]} />);

    expect(screen.getByText('1단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('2단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('3단계 · 5')).toBeInTheDocument();
    expect(screen.getByText('4단계 · 0')).toBeInTheDocument();
    expect(screen.getByText('5단계 · 0')).toBeInTheDocument();
  });

  it('첫 번째 레벨에는 rounded-l-md, 마지막 레벨에는 rounded-r-md가 적용되고 중간 레벨에는 없다', () => {
    render(<TrendScoreDistribution counts={[10, 20, 30, 25, 15]} />);

    expect(screen.getByText('1단계 · 10').parentElement).toHaveClass(
      'rounded-l-md'
    );
    expect(screen.getByText('5단계 · 15').parentElement).toHaveClass(
      'rounded-r-md'
    );

    const middle = screen.getByText('3단계 · 30').parentElement;
    expect(middle).not.toHaveClass('rounded-l-md');
    expect(middle).not.toHaveClass('rounded-r-md');
  });

  it('className prop으로 전달한 커스텀 클래스가 최상위 wrapper에 병합된다', () => {
    const { container } = render(
      <TrendScoreDistribution
        counts={[10, 20, 30, 25, 15]}
        className="custom-class"
      />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
  });

  it('className 미전달 시 기본 레이아웃 클래스만 적용된다', () => {
    const { container } = render(
      <TrendScoreDistribution counts={[10, 20, 30, 25, 15]} />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('bg-background-normal');
  });

  it('마운트 직후 바 전체가 오른쪽부터 가려진 상태(clip-path)로 시작한다', () => {
    render(<TrendScoreDistribution counts={[10, 20, 30, 25, 15]} />);

    expect(
      screen.getByText('1단계 · 10').parentElement?.parentElement
    ).toHaveStyle({ clipPath: 'inset(0 100% 0 0)' });
  });
});
