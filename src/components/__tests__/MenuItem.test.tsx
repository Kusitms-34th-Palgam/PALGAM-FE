import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MenuItem } from '@/components/MenuItem';

describe('MenuItem', () => {
  it('label만 전달하면 해당 텍스트가 버튼 안에 표시된다', () => {
    render(<MenuItem label="키친솔루션사업부" />);

    expect(
      screen.getByRole('button', { name: '키친솔루션사업부' })
    ).toBeInTheDocument();
  });

  it('기본 type은 "button"이다', () => {
    render(<MenuItem label="키친솔루션사업부" />);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('selected=false(기본)이면 비선택 배경 클래스가 적용된다', () => {
    render(<MenuItem label="키친솔루션사업부" />);

    expect(screen.getByRole('button')).toHaveClass('bg-background-normal');
  });

  it('selected=true이면 선택 전용 배경 클래스가 적용된다', () => {
    render(<MenuItem label="키친솔루션사업부" selected />);

    expect(screen.getByRole('button')).toHaveClass(
      'bg-background-secondary-darker'
    );
  });

  it('indicator=true(기본)이면 좌측 dot이 렌더링된다', () => {
    const { container } = render(<MenuItem label="키친솔루션사업부" />);

    expect(container.querySelector('span.rounded-full')).toBeInTheDocument();
  });

  it('indicator=false이면 dot이 렌더링되지 않는다', () => {
    const { container } = render(
      <MenuItem label="키친솔루션사업부" indicator={false} />
    );

    expect(
      container.querySelector('span.rounded-full')
    ).not.toBeInTheDocument();
  });

  it('indicatorClassName을 전달하면 dot에 해당 클래스가 적용된다', () => {
    const { container } = render(
      <MenuItem
        label="키친솔루션사업부"
        indicatorClassName="bg-background-pink"
      />
    );

    expect(container.querySelector('span.rounded-full')).toHaveClass(
      'bg-background-pink'
    );
  });

  it('className prop 전달 시 해당 클래스가 포함된다', () => {
    render(<MenuItem label="키친솔루션사업부" className="custom-class" />);

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<MenuItem label="키친솔루션사업부" onClick={handleClick} />);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
