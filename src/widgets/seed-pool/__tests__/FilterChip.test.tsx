import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { FilterChip } from '@/widgets/seed-pool/FilterChip';

describe('FilterChip', () => {
  it('defaultSelected 없이 렌더하면 aria-pressed가 false이고 property 텍스트가 보인다', () => {
    render(<FilterChip property="미래사업" />);

    const button = screen.getByRole('button', { name: '미래사업' });
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('클릭하면 aria-pressed가 true로 바뀌고 onToggle이 true로 호출된다', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    render(<FilterChip property="미래사업" onToggle={handleToggle} />);

    await user.click(screen.getByRole('button', { name: '미래사업' }));

    expect(screen.getByRole('button', { name: '미래사업' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(handleToggle).toHaveBeenCalledWith(true);
  });

  it('선택된 상태에서 다시 클릭하면 aria-pressed가 false로 돌아가고 onToggle이 false로 호출된다', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    render(<FilterChip property="미래사업" onToggle={handleToggle} />);
    const button = screen.getByRole('button', { name: '미래사업' });

    await user.click(button);
    await user.click(button);

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(handleToggle).toHaveBeenLastCalledWith(false);
  });

  it('defaultSelected=true로 렌더하면 클릭 없이도 처음부터 aria-pressed가 true이다', () => {
    render(<FilterChip property="미래사업" defaultSelected />);

    expect(screen.getByRole('button', { name: '미래사업' })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  });

  it('defaultSelected=true인 상태에서 클릭하면 onToggle이 false로 호출된다', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    render(
      <FilterChip property="미래사업" defaultSelected onToggle={handleToggle} />
    );

    await user.click(screen.getByRole('button', { name: '미래사업' }));

    expect(handleToggle).toHaveBeenCalledWith(false);
  });

  it('onToggle을 전달하지 않고 클릭해도 에러 없이 aria-pressed가 토글된다', async () => {
    const user = userEvent.setup();
    render(<FilterChip property="미래사업" />);
    const button = screen.getByRole('button', { name: '미래사업' });

    await user.click(button);

    expect(button).toHaveAttribute('aria-pressed', 'true');
  });

  it.each([
    ['미래사업', 'bg-background-pink-darker'],
    ['혁신사업', 'bg-background-green-darker'],
    ['안정사업', 'bg-background-yellow-darker'],
    ['확장사업', 'bg-background-blue-darker'],
  ] as const)(
    'property가 %s이고 선택된 상태이면 %s 클래스가 적용된다',
    async (property, expectedClass) => {
      const user = userEvent.setup();
      render(<FilterChip property={property} />);

      await user.click(screen.getByRole('button', { name: property }));

      expect(screen.getByRole('button', { name: property })).toHaveClass(
        expectedClass
      );
    }
  );

  it('className prop 전달 시 버튼에 해당 클래스가 포함된다', () => {
    render(<FilterChip property="미래사업" className="custom-class" />);

    expect(screen.getByRole('button', { name: '미래사업' })).toHaveClass(
      'custom-class'
    );
  });
});
