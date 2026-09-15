import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MenuTrigger } from '@/components/MenuTrigger';

const items = [{ label: '최신순' }, { label: '오래된순' }];

describe('MenuTrigger', () => {
  it('기본 렌더링 시 label이 표시되고 aria-haspopup="menu", aria-expanded="false"이다', () => {
    render(<MenuTrigger label="정렬" items={items} />);

    const trigger = screen.getByRole('button', { name: '정렬' });
    expect(trigger).toHaveAttribute('aria-haspopup', 'menu');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('트리거 버튼을 클릭하면 aria-expanded가 true로 바뀐다', async () => {
    const user = userEvent.setup();
    render(<MenuTrigger label="정렬" items={items} />);

    await user.click(screen.getByRole('button', { name: '정렬' }));

    expect(screen.getByRole('button', { name: '정렬' })).toHaveAttribute(
      'aria-expanded',
      'true'
    );
  });

  it('열린 상태에서 트리거 버튼을 다시 클릭하면 aria-expanded가 false로 돌아간다', async () => {
    const user = userEvent.setup();
    render(<MenuTrigger label="정렬" items={items} />);
    const trigger = screen.getByRole('button', { name: '정렬' });

    await user.click(trigger);
    await user.click(trigger);

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('메뉴가 열리면 items 배열의 각 항목이 menuitem으로 렌더된다', async () => {
    const user = userEvent.setup();
    render(<MenuTrigger label="정렬" items={items} />);

    await user.click(screen.getByRole('button', { name: '정렬' }));

    expect(
      screen.getByRole('menuitem', { name: '최신순' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('menuitem', { name: '오래된순' })
    ).toBeInTheDocument();
  });

  it('items가 빈 배열이면 menuitem이 하나도 렌더되지 않는다', async () => {
    const user = userEvent.setup();
    render(<MenuTrigger label="정렬" items={[]} />);

    await user.click(screen.getByRole('button', { name: '정렬' }));

    expect(screen.queryAllByRole('menuitem')).toHaveLength(0);
  });

  it('메뉴 항목을 클릭하면 onSelect가 클릭한 값으로 호출되고 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    const handleSelect = vi.fn();
    render(<MenuTrigger label="정렬" items={items} onSelect={handleSelect} />);
    const trigger = screen.getByRole('button', { name: '정렬' });
    await user.click(trigger);

    await user.click(screen.getByRole('menuitem', { name: '오래된순' }));

    expect(handleSelect).toHaveBeenCalledExactlyOnceWith('오래된순');
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('onSelect가 전달되지 않아도 항목 클릭 시 에러 없이 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    render(<MenuTrigger label="정렬" items={items} />);
    const trigger = screen.getByRole('button', { name: '정렬' });
    await user.click(trigger);

    await user.click(screen.getByRole('menuitem', { name: '최신순' }));

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('메뉴가 열린 상태에서 바깥 영역을 클릭하면 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    render(<MenuTrigger label="정렬" items={items} />);
    const trigger = screen.getByRole('button', { name: '정렬' });
    await user.click(trigger);

    await user.click(document.body);

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('메뉴가 닫힌 상태에서 바깥을 클릭해도 에러 없이 닫힌 상태를 유지한다', async () => {
    const user = userEvent.setup();
    render(<MenuTrigger label="정렬" items={items} />);
    const trigger = screen.getByRole('button', { name: '정렬' });

    await user.click(document.body);

    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('indicatorClassName이 있으면 트리거의 현재 선택값과 해당 메뉴 항목에 색상 점이 렌더된다', () => {
    const coloredItems = [
      { label: '최신순', indicatorClassName: 'bg-background-pink' },
      { label: '오래된순', indicatorClassName: 'bg-background-blue' },
    ];
    const { container } = render(
      <MenuTrigger label="최신순" items={coloredItems} />
    );

    expect(container.querySelectorAll('.rounded-full')).toHaveLength(3);
    expect(container.querySelector('.bg-background-pink')).toBeInTheDocument();
  });

  it('className prop 전달 시 최상위 컨테이너에 해당 클래스가 포함된다', () => {
    const { container } = render(
      <MenuTrigger label="정렬" items={items} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
  });
});
