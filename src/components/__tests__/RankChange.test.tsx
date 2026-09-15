import { render, screen } from '@testing-library/react';
import { RankChange } from '@/components/RankChange';

describe('RankChange', () => {
  it('props 생략 시 기본값(size=M, direction=up)으로 count 텍스트와 화살표가 렌더되고 up 색상 클래스가 적용된다', () => {
    const { container } = render(<RankChange count={3} />);

    expect(screen.getByText('3')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveClass('text-foreground-green');
  });

  it('direction="down"이면 count 텍스트와 화살표가 렌더되고 down 색상 클래스가 적용된다', () => {
    const { container } = render(<RankChange count={3} direction="down" />);

    expect(screen.getByText('3')).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
    expect(container.querySelector('svg')).toHaveClass(
      'text-foreground-primary'
    );
  });

  it('direction="none"이면 count 텍스트는 렌더되지 않고 dash 아이콘만 렌더된다', () => {
    const { container } = render(<RankChange count={3} direction="none" />);

    expect(screen.queryByText('3')).not.toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('direction="none" + size="L"이면 박스 크기 클래스가 적용된다', () => {
    const { container } = render(
      <RankChange count={3} direction="none" size="L" />
    );
    const box = container.firstElementChild as HTMLElement;

    expect(box).toHaveClass('h-6', 'w-[35px]');
  });

  it('direction="none" + size 기본값(M)이면 박스 크기 클래스가 적용된다', () => {
    const { container } = render(<RankChange count={3} direction="none" />);
    const box = container.firstElementChild as HTMLElement;

    expect(box).toHaveClass('h-[23px]', 'w-[29px]');
  });

  it('size="L" + direction="up"이면 텍스트·화살표 크기 클래스가 적용된다', () => {
    const { container } = render(<RankChange count={3} size="L" />);

    expect(screen.getByText('3')).toHaveClass('text-body-1');
    expect(container.querySelector('svg')).toHaveClass('size-6');
  });

  it('size 기본값(M) + direction="up"이면 텍스트·화살표 크기 클래스가 적용된다', () => {
    const { container } = render(<RankChange count={3} />);

    expect(screen.getByText('3')).toHaveClass('text-body-3');
    expect(container.querySelector('svg')).toHaveClass('size-5');
  });

  it('count=0이면 "0"이 렌더된다', () => {
    render(<RankChange count={0} />);

    expect(screen.getByText('0')).toBeInTheDocument();
  });

  it('count가 음수(-5)이면 "-5"가 렌더된다', () => {
    render(<RankChange count={-5} />);

    expect(screen.getByText('-5')).toBeInTheDocument();
  });

  it('count가 큰 숫자(99999)이면 그대로 렌더된다', () => {
    render(<RankChange count={99999} />);

    expect(screen.getByText('99999')).toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 병합된다', () => {
    const { container } = render(
      <RankChange count={3} className="custom-class" />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
  });
});
