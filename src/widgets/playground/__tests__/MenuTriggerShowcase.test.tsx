import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MenuTriggerShowcase } from '@/widgets/playground/MenuTriggerShowcase';
import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';

describe('MenuTriggerShowcase', () => {
  it('초기 렌더 시 트리거 버튼에 SEED_POOL_PROPERTY_ORDER의 첫 항목이 표시된다', () => {
    render(<MenuTriggerShowcase />);

    expect(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_ORDER[0] })
    ).toBeInTheDocument();
  });

  it('트리거 버튼을 클릭하면 메뉴가 열리고 SEED_POOL_PROPERTY_ORDER 순서대로 항목이 렌더링된다', async () => {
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

  it('메뉴에서 다른 항목을 클릭하면 트리거 라벨이 해당 항목으로 바뀐다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);

    await user.click(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_ORDER[0] })
    );
    await user.click(
      screen.getByRole('menuitem', { name: SEED_POOL_PROPERTY_ORDER[1] })
    );

    expect(
      screen.getByRole('button', { name: SEED_POOL_PROPERTY_ORDER[1] })
    ).toBeInTheDocument();
  });
});
