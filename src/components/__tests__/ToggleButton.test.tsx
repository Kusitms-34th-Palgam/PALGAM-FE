import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { ToggleButton } from '@/components/ToggleButton';

describe('ToggleButton', () => {
  it('props 생략 시 기본값(L 사이즈, checked=false)으로 렌더된다', () => {
    render(<ToggleButton />);
    const input = screen.getByRole('checkbox') as HTMLInputElement;

    expect(input).toBeInTheDocument();
    expect(input.checked).toBe(false);
  });

  it('checked=true이면 트랙에 on 배경 클래스가 적용된다', () => {
    const { container } = render(<ToggleButton checked />);
    const track = container.querySelector('span') as HTMLElement;

    expect(track.className).toContain('bg-background-primary');
  });

  it('checked=false이면 트랙에 off 배경 클래스가 적용된다', () => {
    const { container } = render(<ToggleButton checked={false} />);
    const track = container.querySelector('span') as HTMLElement;

    expect(track.className).toContain('bg-background-tetiary-darker');
  });

  it('클릭하면 onChange가 반전된 값(true)과 함께 호출된다', async () => {
    const user = userEvent.setup();
    const handleChange = vi.fn();
    render(<ToggleButton checked={false} onChange={handleChange} />);

    await user.click(screen.getByRole('checkbox'));

    expect(handleChange).toHaveBeenCalledWith(true);
  });

  it('size="S"이면 트랙·썸에 S 사이즈 클래스가 적용된다', () => {
    const { container } = render(<ToggleButton size="S" />);
    const track = container.querySelector('span') as HTMLElement;
    const thumb = track.querySelector('span') as HTMLElement;

    expect(track.className).toContain('w-8');
    expect(thumb.className).toContain('size-4');
  });

  it('label을 전달하면 텍스트가 렌더된다', () => {
    render(<ToggleButton label="토글버튼" />);

    expect(screen.getByText('토글버튼')).toBeInTheDocument();
  });

  it('label을 전달하지 않으면 라벨 텍스트가 렌더되지 않는다', () => {
    render(<ToggleButton />);

    expect(screen.queryByText('토글버튼')).not.toBeInTheDocument();
  });

  it('className prop으로 전달한 커스텀 클래스가 최상위 label에 병합된다', () => {
    const { container } = render(<ToggleButton className="custom-class" />);
    const outer = container.firstElementChild as HTMLElement;

    expect(outer.className).toContain('custom-class');
  });
});
