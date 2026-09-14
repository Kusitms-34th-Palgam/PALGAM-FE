import { render, screen } from '@testing-library/react';
import { HeatmapItem } from '@/components/HeatmapItem';

describe('HeatmapItem', () => {
  it('number가 텍스트로 그대로 렌더된다', () => {
    render(<HeatmapItem number={42} level={1} />);

    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('number가 0이면 "0"이 렌더된다', () => {
    render(<HeatmapItem number={0} level={1} />);

    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('number가 음수이면 그대로 렌더된다', () => {
    render(<HeatmapItem number={-5} level={1} />);

    expect(screen.getByText('-5')).toBeInTheDocument();
  });

  it('number가 큰 수여도 그대로 렌더된다', () => {
    render(<HeatmapItem number={999999} level={1} />);

    expect(screen.getByText('999999')).toBeInTheDocument();
  });

  it('level=1이면 배경과 텍스트 색 클래스가 적용된다', () => {
    render(<HeatmapItem number={1} level={1} />);

    const text = screen.getByText('1');
    expect(text.closest('div')).toHaveClass('bg-foreground-quanternary');
    expect(text).toHaveClass('text-foreground-secondary');
  });

  it('level=2이면 배경과 텍스트 색 클래스가 적용된다', () => {
    render(<HeatmapItem number={2} level={2} />);

    const text = screen.getByText('2');
    expect(text.closest('div')).toHaveClass('bg-foreground-tetiary-lighter');
    expect(text).toHaveClass('text-foreground-secondary');
  });

  it('level=3이면 배경과 텍스트 색 클래스가 적용된다', () => {
    render(<HeatmapItem number={3} level={3} />);

    const text = screen.getByText('3');
    expect(text.closest('div')).toHaveClass('bg-foreground-tetiary');
    expect(text).toHaveClass('text-foreground-normal-reverse');
  });

  it('level=4이면 배경과 텍스트 색 클래스가 적용된다', () => {
    render(<HeatmapItem number={4} level={4} />);

    const text = screen.getByText('4');
    expect(text.closest('div')).toHaveClass('bg-foreground-secondary-lighter');
    expect(text).toHaveClass('text-foreground-normal-reverse');
  });

  it('level=5이면 배경과 텍스트 색 클래스가 적용된다', () => {
    render(<HeatmapItem number={5} level={5} />);

    const text = screen.getByText('5');
    expect(text.closest('div')).toHaveClass('bg-foreground-secondary');
    expect(text).toHaveClass('text-foreground-normal-reverse');
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(<HeatmapItem number={1} level={1} className="custom-class" />);

    expect(
      screen.getByText('1').closest('div.custom-class')
    ).toBeInTheDocument();
  });
});
