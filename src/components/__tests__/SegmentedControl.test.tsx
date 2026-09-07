import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SegmentedControl } from '@/components/SegmentedControl';

describe('SegmentedControl', () => {
  it('기본 props로 leftText, rightText가 모두 렌더된다', () => {
    render(
      <SegmentedControl
        leftIcon={<span>left-icon</span>}
        leftText="전체"
        rightIcon={<span>right-icon</span>}
        rightText="즐겨찾기"
        selected="left"
        onSelectedChange={() => {}}
      />
    );

    expect(screen.getByText('전체')).toBeInTheDocument();
    expect(screen.getByText('즐겨찾기')).toBeInTheDocument();
  });

  it("selected='left'일 때 왼쪽 SegmentItem은 aria-pressed=true, 오른쪽은 false다", () => {
    render(
      <SegmentedControl
        leftIcon={<span>left-icon</span>}
        leftText="전체"
        rightIcon={<span>right-icon</span>}
        rightText="즐겨찾기"
        selected="left"
        onSelectedChange={() => {}}
      />
    );

    expect(screen.getByRole('button', { name: /전체/ })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: /즐겨찾기/ })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it("selected='right'일 때 오른쪽 SegmentItem은 aria-pressed=true, 왼쪽은 false다", () => {
    render(
      <SegmentedControl
        leftIcon={<span>left-icon</span>}
        leftText="전체"
        rightIcon={<span>right-icon</span>}
        rightText="즐겨찾기"
        selected="right"
        onSelectedChange={() => {}}
      />
    );

    expect(screen.getByRole('button', { name: /즐겨찾기/ })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: /전체/ })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it("왼쪽 SegmentItem 클릭 시 onSelectedChange가 'left' 인자로 정확히 1번 호출된다", async () => {
    const user = userEvent.setup();
    const handleSelectedChange = vi.fn();
    render(
      <SegmentedControl
        leftIcon={<span>left-icon</span>}
        leftText="전체"
        rightIcon={<span>right-icon</span>}
        rightText="즐겨찾기"
        selected="right"
        onSelectedChange={handleSelectedChange}
      />
    );

    await user.click(screen.getByRole('button', { name: /전체/ }));

    expect(handleSelectedChange).toHaveBeenCalledTimes(1);
    expect(handleSelectedChange).toHaveBeenCalledWith('left');
  });

  it("오른쪽 SegmentItem 클릭 시 onSelectedChange가 'right' 인자로 정확히 1번 호출된다", async () => {
    const user = userEvent.setup();
    const handleSelectedChange = vi.fn();
    render(
      <SegmentedControl
        leftIcon={<span>left-icon</span>}
        leftText="전체"
        rightIcon={<span>right-icon</span>}
        rightText="즐겨찾기"
        selected="left"
        onSelectedChange={handleSelectedChange}
      />
    );

    await user.click(screen.getByRole('button', { name: /즐겨찾기/ }));

    expect(handleSelectedChange).toHaveBeenCalledTimes(1);
    expect(handleSelectedChange).toHaveBeenCalledWith('right');
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <SegmentedControl
        leftIcon={<span>left-icon</span>}
        leftText="전체"
        rightIcon={<span>right-icon</span>}
        rightText="즐겨찾기"
        selected="left"
        onSelectedChange={() => {}}
        className="custom-class"
      />
    );

    const wrapper = container.firstChild as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
    expect(wrapper).toHaveClass('flex');
  });
});
