import { render, screen, waitFor } from '@testing-library/react';
import { BarItem } from '@/components/BarItem';
import { HOME_REVEAL_DURATION } from '@/constants/homeReveal';

// 진입 효과가 끝날 때까지 기다려야 하므로 기본 timeout(1초)보다 길게 잡는다
const REVEAL_TIMEOUT = HOME_REVEAL_DURATION * 1000 + 1000;

describe('BarItem', () => {
  it('기본 props(rank 미지정)로 렌더하면 기본(Default) 배경색 클래스가 채움 바에 적용된다', () => {
    const { container } = render(<BarItem value={50} maxValue={100} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveClass('bg-background-tetiary-darker');
  });

  it('value=0이면 채움 바 width가 0%로 렌더된다', async () => {
    const { container } = render(<BarItem value={0} maxValue={100} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    await waitFor(() => expect(fill).toHaveStyle({ width: '0%' }));
  });

  it('value가 maxValue를 초과하면 width가 100%로 clamp된다', async () => {
    const { container } = render(<BarItem value={150} maxValue={100} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    await waitFor(() => expect(fill).toHaveStyle({ width: '100%' }), {
      timeout: REVEAL_TIMEOUT,
    });
  });

  it('maxValue가 0 이하이면 percentage가 0%로 렌더된다', async () => {
    const { container } = render(<BarItem value={50} maxValue={0} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    await waitFor(() => expect(fill).toHaveStyle({ width: '0%' }));
  });

  it("rank='Top'이면 Top 배경색 클래스가 적용되고 Default 클래스는 적용되지 않는다", () => {
    const { container } = render(
      <BarItem value={50} maxValue={100} rank="Top" />
    );
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveClass('bg-background-primary');
    expect(fill).not.toHaveClass('bg-background-tetiary-darker');
  });

  it("rank='Default'를 명시하면 Default 배경색 클래스가 적용된다", () => {
    const { container } = render(
      <BarItem value={50} maxValue={100} rank="Default" />
    );
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveClass('bg-background-tetiary-darker');
  });

  it('value가 텍스트로 화면에 표시된다', () => {
    render(<BarItem value={42} maxValue={100} />);

    expect(screen.getByText('42')).toBeInTheDocument();
  });

  it('마운트 직후 채움 바가 width 0%로 시작해 목표 비율까지 채워진다', async () => {
    const { container } = render(<BarItem value={50} maxValue={100} />);
    const fill = container.firstElementChild!.firstElementChild as HTMLElement;

    expect(fill).toHaveStyle({ width: '0%' });
    await waitFor(() => expect(fill).toHaveStyle({ width: '50%' }), {
      timeout: REVEAL_TIMEOUT,
    });
  });
});
