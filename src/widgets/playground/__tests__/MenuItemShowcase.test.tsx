import { render, screen } from '@testing-library/react';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import { SEED_POOL_PROPERTY_ORDER } from '@/constants/seedPoolPropertyStyle';
import { MenuItemShowcase } from '@/widgets/playground/MenuItemShowcase';

describe('MenuItemShowcase', () => {
  it('비선택 행에 SEED_POOL_PROPERTY_ORDER 순서대로 라벨이 렌더링된다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const unselectedRow = buttons.slice(0, SEED_POOL_PROPERTY_ORDER.length);

    unselectedRow.forEach((button, index) => {
      expect(button).toHaveTextContent(
        SEED_POOL_PROPERTY_LABEL[SEED_POOL_PROPERTY_ORDER[index]]
      );
    });
  });

  it('각 property의 indicator가 SEED_POOL_PROPERTY_STYLE의 base 색상 클래스를 갖는다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const expectedIndicatorClassName: Record<string, string> = {
      FUTURE: 'bg-background-pink',
      INNOVATION: 'bg-background-green',
      EXPANSION: 'bg-background-blue',
      STABLE: 'bg-background-yellow',
    };

    SEED_POOL_PROPERTY_ORDER.forEach((property, index) => {
      const indicator = buttons[index].querySelector('span');
      expect(indicator).toHaveClass(expectedIndicatorClassName[property]);
    });
  });

  it('비선택 그룹 버튼은 기본 배경색을 갖고 선택 배경색은 갖지 않는다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const unselectedRow = buttons.slice(0, SEED_POOL_PROPERTY_ORDER.length);

    unselectedRow.forEach((button) => {
      expect(button).toHaveClass('bg-background-normal');
      expect(button).not.toHaveClass('bg-background-secondary-darker');
    });
  });

  it('선택 그룹 버튼은 선택 배경색을 갖는다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const selectedRow = buttons.slice(SEED_POOL_PROPERTY_ORDER.length);

    selectedRow.forEach((button) => {
      expect(button).toHaveClass('bg-background-secondary-darker');
    });
  });

  it('버튼이 총 8개(비선택 4 + 선택 4) 렌더링되고 각 라벨은 2번씩 나타난다', () => {
    render(<MenuItemShowcase />);

    expect(screen.getAllByRole('button')).toHaveLength(
      SEED_POOL_PROPERTY_ORDER.length * 2
    );
    SEED_POOL_PROPERTY_ORDER.forEach((property) => {
      expect(
        screen.getAllByText(SEED_POOL_PROPERTY_LABEL[property])
      ).toHaveLength(2);
    });
  });
});
