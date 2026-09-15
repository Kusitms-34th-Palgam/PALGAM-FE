import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MenuTriggerShowcase } from '@/widgets/playground/MenuTriggerShowcase';
import {
  SEED_POOL_PROPERTY_ORDER,
  SEED_POOL_PROPERTY_STYLE,
} from '@/constants/seedPoolPropertyStyle';

describe('MenuTriggerShowcase', () => {
  it('초기 렌더링 시 트리거에 SEED_POOL_PROPERTY_ORDER의 첫 번째 항목 라벨과 indicator 색상이 표시된다', () => {
    render(<MenuTriggerShowcase />);
    const trigger = screen.getByRole('button', {
      name: SEED_POOL_PROPERTY_ORDER[0],
    });

    expect(trigger).toBeInTheDocument();
    expect(trigger.querySelectorAll('span > span')[0]).toHaveClass(
      SEED_POOL_PROPERTY_STYLE[SEED_POOL_PROPERTY_ORDER[0]].base
    );
  });

  it('트리거 버튼 클릭 시 메뉴가 열리고 SEED_POOL_PROPERTY_ORDER 순서대로 항목이 렌더링된다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);

    await user.click(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_ORDER[0] })
    );

    const menuItems = screen.getAllByRole('menuitem');
    expect(menuItems).toHaveLength(SEED_POOL_PROPERTY_ORDER.length);
    menuItems.forEach((item, index) => {
      expect(item).toHaveTextContent(SEED_POOL_PROPERTY_ORDER[index]);
    });
  });

  it('메뉴 항목을 클릭하면 트리거 라벨이 선택한 항목으로 바뀌고 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);
    const target = SEED_POOL_PROPERTY_ORDER[2];

    await user.click(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_ORDER[0] })
    );
    await user.click(screen.getByRole('menuitem', { name: target }));

    const trigger = screen.getByRole('button', { name: target });
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it.each(SEED_POOL_PROPERTY_ORDER)(
    '%s 선택 시 트리거 indicator가 SEED_POOL_PROPERTY_STYLE의 base 색상으로 바뀐다',
    async (property) => {
      const user = userEvent.setup();
      render(<MenuTriggerShowcase />);

      await user.click(
        screen.getByRole('button', { name: SEED_POOL_PROPERTY_ORDER[0] })
      );
      await user.click(screen.getByRole('menuitem', { name: property }));

      const trigger = screen.getByRole('button', { name: property });
      expect(trigger.querySelectorAll('span > span')[0]).toHaveClass(
        SEED_POOL_PROPERTY_STYLE[property].base
      );
    }
  );

  it('메뉴가 열린 상태에서 트리거 버튼을 다시 클릭하면 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);
    const trigger = screen.getByRole('button', {
      name: SEED_POOL_PROPERTY_ORDER[0],
    });

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it('메뉴가 열린 상태에서 메뉴 바깥을 클릭하면 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);
    const trigger = screen.getByRole('button', {
      name: SEED_POOL_PROPERTY_ORDER[0],
    });

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await user.click(document.body);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
