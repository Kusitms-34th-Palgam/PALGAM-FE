import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import { FilterChip } from '@/widgets/seed-pool/FilterChip';

describe('FilterChip', () => {
  it('defaultSelected 없이 렌더하면 aria-pressed가 false이고 property 텍스트가 보인다', () => {
    render(<FilterChip property="FUTURE" />);

    const button = screen.getByRole('button', {
      name: SEED_POOL_PROPERTY_LABEL.FUTURE,
    });
    expect(button).toHaveAttribute('aria-pressed', 'false');
  });

  it('클릭하면 aria-pressed가 true로 바뀌고 onToggle이 true로 호출된다', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    render(<FilterChip property="FUTURE" onToggle={handleToggle} />);

    await user.click(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_LABEL.FUTURE })
    );

    expect(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_LABEL.FUTURE })
    ).toHaveAttribute('aria-pressed', 'true');
    expect(handleToggle).toHaveBeenCalledWith(true);
  });

  it('선택된 상태에서 다시 클릭하면 aria-pressed가 false로 돌아가고 onToggle이 false로 호출된다', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    render(<FilterChip property="FUTURE" onToggle={handleToggle} />);
    const button = screen.getByRole('button', {
      name: SEED_POOL_PROPERTY_LABEL.FUTURE,
    });

    await user.click(button);
    await user.click(button);

    expect(button).toHaveAttribute('aria-pressed', 'false');
    expect(handleToggle).toHaveBeenLastCalledWith(false);
  });

  it('defaultSelected=true로 렌더하면 클릭 없이도 처음부터 aria-pressed가 true이다', () => {
    render(<FilterChip property="FUTURE" defaultSelected />);

    expect(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_LABEL.FUTURE })
    ).toHaveAttribute('aria-pressed', 'true');
  });

  it('defaultSelected=true인 상태에서 클릭하면 onToggle이 false로 호출된다', async () => {
    const user = userEvent.setup();
    const handleToggle = vi.fn();
    render(
      <FilterChip property="FUTURE" defaultSelected onToggle={handleToggle} />
    );

    await user.click(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_LABEL.FUTURE })
    );

    expect(handleToggle).toHaveBeenCalledWith(false);
  });

  it('onToggle을 전달하지 않고 클릭해도 에러 없이 aria-pressed가 토글된다', async () => {
    const user = userEvent.setup();
    render(<FilterChip property="FUTURE" />);
    const button = screen.getByRole('button', {
      name: SEED_POOL_PROPERTY_LABEL.FUTURE,
    });

    await user.click(button);

    expect(button).toHaveAttribute('aria-pressed', 'true');
  });

  it.each([
    ['FUTURE', 'bg-background-pink-darker'],
    ['INNOVATION', 'bg-background-green-darker'],
    ['STABLE', 'bg-background-yellow-darker'],
    ['EXPANSION', 'bg-background-blue-darker'],
  ] as const)(
    'property가 %s이고 선택된 상태이면 %s 클래스가 적용된다',
    async (property, expectedClass) => {
      const user = userEvent.setup();
      render(<FilterChip property={property} />);
      const label = SEED_POOL_PROPERTY_LABEL[property];

      await user.click(screen.getByRole('button', { name: label }));

      expect(screen.getByRole('button', { name: label })).toHaveClass(
        expectedClass
      );
    }
  );

  it('className prop 전달 시 버튼에 해당 클래스가 포함된다', () => {
    render(<FilterChip property="FUTURE" className="custom-class" />);

    expect(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_LABEL.FUTURE })
    ).toHaveClass('custom-class');
  });
});
