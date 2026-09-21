import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MenuTriggerShowcase } from '@/widgets/playground/MenuTriggerShowcase';
import {
  BUSINESS_DIVISION_ORDER,
  BUSINESS_DIVISION_STYLE,
} from '@/constants/businessDivisionStyle';

describe('MenuTriggerShowcase', () => {
  it('초기 렌더링 시 트리거에 BUSINESS_DIVISION_ORDER의 첫 번째 항목 라벨과 indicator 색상이 표시된다', () => {
    render(<MenuTriggerShowcase />);
    const trigger = screen.getByRole('button', {
      name: BUSINESS_DIVISION_ORDER[0],
    });

    expect(trigger).toBeInTheDocument();
    expect(trigger.querySelectorAll('span > span')[0]).toHaveClass(
      BUSINESS_DIVISION_STYLE[BUSINESS_DIVISION_ORDER[0]].base
    );
  });

  it('트리거 버튼 클릭 시 메뉴가 열리고 BUSINESS_DIVISION_ORDER 순서대로 항목이 렌더링된다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);

    await user.click(
      screen.getByRole('button', { name: BUSINESS_DIVISION_ORDER[0] })
    );

    const menuItems = screen.getAllByRole('menuitem');
    expect(menuItems).toHaveLength(BUSINESS_DIVISION_ORDER.length);
    menuItems.forEach((item, index) => {
      expect(item).toHaveTextContent(BUSINESS_DIVISION_ORDER[index]);
    });
  });

  it('메뉴 항목을 클릭하면 트리거 라벨이 선택한 항목으로 바뀌고 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);
    const target = BUSINESS_DIVISION_ORDER[2];

    await user.click(
      screen.getByRole('button', { name: BUSINESS_DIVISION_ORDER[0] })
    );
    await user.click(screen.getByRole('menuitem', { name: target }));

    const trigger = screen.getByRole('button', { name: target });
    expect(trigger).toBeInTheDocument();
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });

  it.each(BUSINESS_DIVISION_ORDER)(
    '%s 선택 시 트리거 indicator가 BUSINESS_DIVISION_STYLE의 base 색상으로 바뀐다',
    async (businessDivision) => {
      const user = userEvent.setup();
      render(<MenuTriggerShowcase />);

      await user.click(
        screen.getByRole('button', { name: BUSINESS_DIVISION_ORDER[0] })
      );
      await user.click(
        screen.getByRole('menuitem', { name: businessDivision })
      );

      const trigger = screen.getByRole('button', { name: businessDivision });
      expect(trigger.querySelectorAll('span > span')[0]).toHaveClass(
        BUSINESS_DIVISION_STYLE[businessDivision].base
      );
    }
  );

  it('메뉴가 열린 상태에서 트리거 버튼을 다시 클릭하면 메뉴가 닫힌다', async () => {
    const user = userEvent.setup();
    render(<MenuTriggerShowcase />);
    const trigger = screen.getByRole('button', {
      name: BUSINESS_DIVISION_ORDER[0],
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
      name: BUSINESS_DIVISION_ORDER[0],
    });

    await user.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');

    await user.click(document.body);
    expect(trigger).toHaveAttribute('aria-expanded', 'false');
  });
});
