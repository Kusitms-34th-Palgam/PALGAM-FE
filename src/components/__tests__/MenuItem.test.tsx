import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MenuItem } from '@/components/MenuItem';

describe('MenuItem', () => {
  it('property만 전달하면 해당 텍스트가 버튼 안에 표시된다', () => {
    render(<MenuItem property="미래사업" />);

    expect(
      screen.getByRole('button', { name: '미래사업' })
    ).toBeInTheDocument();
  });

  it('기본 type은 "button"이다', () => {
    render(<MenuItem property="미래사업" />);

    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('selected=false(기본)이면 비선택 배경 클래스가 적용된다', () => {
    render(<MenuItem property="미래사업" />);

    expect(screen.getByRole('button')).toHaveClass('bg-background-normal');
  });

  it('selected=true이면 선택 전용 배경 클래스가 적용된다', () => {
    render(<MenuItem property="미래사업" selected />);

    expect(screen.getByRole('button')).toHaveClass(
      'bg-background-secondary-darker'
    );
  });

  it('indicator=true(기본)이면 좌측 dot이 렌더링된다', () => {
    const { container } = render(<MenuItem property="미래사업" />);

    expect(container.querySelector('span.rounded-full')).toBeInTheDocument();
  });

  it('indicator=false이면 dot이 렌더링되지 않는다', () => {
    const { container } = render(
      <MenuItem property="미래사업" indicator={false} />
    );

    expect(
      container.querySelector('span.rounded-full')
    ).not.toBeInTheDocument();
  });

  it.each([
    ['미래사업', 'bg-background-pink'],
    ['혁신사업', 'bg-background-green'],
    ['안정사업', 'bg-background-yellow'],
    ['확장사업', 'bg-background-blue'],
  ] as const)(
    'property가 %s이면 dot에 %s 클래스가 적용된다',
    (property, expectedClass) => {
      const { container } = render(<MenuItem property={property} />);

      expect(container.querySelector('span.rounded-full')).toHaveClass(
        expectedClass
      );
    }
  );

  it('className prop 전달 시 해당 클래스가 포함된다', () => {
    render(<MenuItem property="미래사업" className="custom-class" />);

    expect(screen.getByRole('button')).toHaveClass('custom-class');
  });

  it('클릭하면 onClick이 호출된다', async () => {
    const user = userEvent.setup();
    const handleClick = vi.fn();
    render(<MenuItem property="미래사업" onClick={handleClick} />);

    await user.click(screen.getByRole('button'));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
