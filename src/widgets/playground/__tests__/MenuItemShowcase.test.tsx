import { render, screen } from '@testing-library/react';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import { BUSINESS_DIVISION_ORDER } from '@/constants/businessDivisionStyle';
import { MenuItemShowcase } from '@/widgets/playground/MenuItemShowcase';

describe('MenuItemShowcase', () => {
  it('비선택 행에 BUSINESS_DIVISION_ORDER 순서대로 라벨이 렌더링된다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const unselectedRow = buttons.slice(0, BUSINESS_DIVISION_ORDER.length);

    unselectedRow.forEach((button, index) => {
      expect(button).toHaveTextContent(
        BUSINESS_DIVISION_LABELS[BUSINESS_DIVISION_ORDER[index]]
      );
    });
  });

  it('각 property의 indicator가 BUSINESS_DIVISION_STYLE의 base 색상 클래스를 갖는다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const expectedIndicatorClassName: Record<string, string> = {
      KITCHEN_SOLUTION: 'bg-background-pink',
      LIVING_SOLUTION: 'bg-background-green',
      COMPONENT_SOLUTION: 'bg-background-blue',
      BUILTIN_COOKING: 'bg-background-yellow',
    };

    BUSINESS_DIVISION_ORDER.forEach((businessDivision, index) => {
      const indicator = buttons[index].querySelector('span');
      expect(indicator).toHaveClass(
        expectedIndicatorClassName[businessDivision]
      );
    });
  });

  it('비선택 그룹 버튼은 기본 배경색을 갖고 선택 배경색은 갖지 않는다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const unselectedRow = buttons.slice(0, BUSINESS_DIVISION_ORDER.length);

    unselectedRow.forEach((button) => {
      expect(button).toHaveClass('bg-background-normal');
      expect(button).not.toHaveClass('bg-background-secondary-darker');
    });
  });

  it('선택 그룹 버튼은 선택 배경색을 갖는다', () => {
    render(<MenuItemShowcase />);
    const buttons = screen.getAllByRole('button');
    const selectedRow = buttons.slice(BUSINESS_DIVISION_ORDER.length);

    selectedRow.forEach((button) => {
      expect(button).toHaveClass('bg-background-secondary-darker');
    });
  });

  it('버튼이 총 8개(비선택 4 + 선택 4) 렌더링되고 각 라벨은 2번씩 나타난다', () => {
    render(<MenuItemShowcase />);

    expect(screen.getAllByRole('button')).toHaveLength(
      BUSINESS_DIVISION_ORDER.length * 2
    );
    BUSINESS_DIVISION_ORDER.forEach((businessDivision) => {
      expect(
        screen.getAllByText(BUSINESS_DIVISION_LABELS[businessDivision])
      ).toHaveLength(2);
    });
  });
});
