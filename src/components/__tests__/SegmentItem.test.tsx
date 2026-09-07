import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SegmentItem } from '@/components/SegmentItem';

describe('SegmentItem', () => {
  it('text 텍스트가 그대로 렌더된다', () => {
    render(<SegmentItem icon={<span>icon</span>} text="전체" />);

    expect(screen.getByText('전체')).toBeInTheDocument();
  });

  it('icon prop으로 전달한 요소가 렌더된다', () => {
    render(<SegmentItem icon={<span>icon</span>} text="전체" />);

    expect(screen.getByText('icon')).toBeInTheDocument();
  });

  it('selected=true일 때 aria-pressed="true"와 선택 배경 클래스가 적용된다', () => {
    render(<SegmentItem icon={<span>icon</span>} text="전체" selected />);

    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('aria-pressed', 'true');
    expect(button).toHaveClass('bg-background-normal');
  });

  it('selected=false(default)일 때 aria-pressed="false"와 hover 클래스가 적용된다', () => {
    render(<SegmentItem icon={<span>icon</span>} text="전체" />);

    const button = screen.getByRole('button');

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(button).toHaveClass('hover:bg-background-tetiary');
    expect(button).not.toHaveClass('bg-background-normal');
  });

  it('클릭 시 onClick이 정확히 1번 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(
      <SegmentItem icon={<span>icon</span>} text="전체" onClick={handleClick} />
    );

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it('onClick이 없을 때 클릭해도 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<SegmentItem icon={<span>icon</span>} text="전체" />);

    await expect(user.click(screen.getByRole('button'))).resolves.not.toThrow();
  });

  it('className prop으로 전달한 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    render(
      <SegmentItem
        icon={<span>icon</span>}
        text="전체"
        className="custom-class"
      />
    );

    const button = screen.getByRole('button');

    expect(button).toHaveClass('custom-class');
    expect(button).toHaveClass('rounded');
  });
});
