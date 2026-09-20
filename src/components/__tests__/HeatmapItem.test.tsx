import { render, screen, waitFor } from '@testing-library/react';
import { HeatmapItem } from '@/components/HeatmapItem';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';
// 진입 효과가 끝날 때까지 기다려야 하므로 기본 timeout(1초)보다 길게 잡는다
const REVEAL_TIMEOUT = HOME_REVEAL_DURATION * 1000 + 1000;

describe('HeatmapItem', () => {
  it('number가 텍스트로 그대로 렌더된다', () => {
    render(<HeatmapItem number={42} level={1} />);

    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('number가 0이면 "0"이 렌더된다', () => {
    render(<HeatmapItem number={0} level={1} />);

    // CountUp의 aria-hidden span이 시작값 "0"을 함께 그려 접근성 텍스트만 조회한다
    expect(
      screen.getByText('0', { ignore: '[aria-hidden="true"]' })
    ).toBeInTheDocument();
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
    const { container } = render(<HeatmapItem number={1} level={1} />);
    const wrapper = container.firstElementChild!;

    expect(wrapper.firstElementChild).toHaveClass('bg-red-050');
    expect(wrapper.querySelector('p')).toHaveClass('text-foreground-secondary');
  });

  it('level=2이면 배경과 텍스트 색 클래스가 적용된다', () => {
    const { container } = render(<HeatmapItem number={2} level={2} />);
    const wrapper = container.firstElementChild!;

    expect(wrapper.firstElementChild).toHaveClass('bg-red-200');
    expect(wrapper.querySelector('p')).toHaveClass('text-foreground-secondary');
  });

  it('level=3이면 배경과 텍스트 색 클래스가 적용된다', () => {
    const { container } = render(<HeatmapItem number={3} level={3} />);
    const wrapper = container.firstElementChild!;

    expect(wrapper.firstElementChild).toHaveClass('bg-red-300');
    expect(wrapper.querySelector('p')).toHaveClass(
      'text-foreground-normal-reverse'
    );
  });

  it('level=4이면 배경과 텍스트 색 클래스가 적용된다', () => {
    const { container } = render(<HeatmapItem number={4} level={4} />);
    const wrapper = container.firstElementChild!;

    expect(wrapper.firstElementChild).toHaveClass('bg-red-600');
    expect(wrapper.querySelector('p')).toHaveClass(
      'text-foreground-normal-reverse'
    );
  });

  it('level=5이면 배경과 텍스트 색 클래스가 적용된다', () => {
    const { container } = render(<HeatmapItem number={5} level={5} />);
    const wrapper = container.firstElementChild!;

    expect(wrapper.firstElementChild).toHaveClass('bg-red-900');
    expect(wrapper.querySelector('p')).toHaveClass(
      'text-foreground-normal-reverse'
    );
  });

  it('className prop 전달 시 wrapper에 해당 클래스가 포함된다', () => {
    render(<HeatmapItem number={1} level={1} className="custom-class" />);

    expect(
      screen.getByText('1').closest('div.custom-class')
    ).toBeInTheDocument();
  });

  it('마운트 직후 레벨 색 오버레이가 투명하게 시작해 불투명해진다', async () => {
    const { container } = render(<HeatmapItem number={5} level={5} />);
    const overlay = container.firstElementChild!.firstElementChild!;

    expect(container.firstElementChild).toHaveClass('bg-red-050');
    expect(overlay).toHaveStyle({ opacity: '0' });
    await waitFor(() => expect(overlay).toHaveStyle({ opacity: '1' }), {
      timeout: REVEAL_TIMEOUT,
    });
  });
});
