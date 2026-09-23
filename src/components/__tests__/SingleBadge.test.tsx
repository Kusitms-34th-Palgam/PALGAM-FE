import { render, screen } from '@testing-library/react';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import { SingleBadge } from '@/components/SingleBadge';

describe('SingleBadge', () => {
  it('property만 전달하면 기본값(size=M, tone=Strong) 클래스가 적용된다', () => {
    render(<SingleBadge businessDivision="KITCHEN_SOLUTION" />);

    expect(
      screen.getByText(BUSINESS_DIVISION_LABELS.KITCHEN_SOLUTION)
    ).toHaveClass(
      'h-8',
      'text-body-1',
      'bg-background-green-darker',
      'text-foreground-normal-reverse'
    );
  });

  it.each([
    ['KITCHEN_SOLUTION', 'Strong', 'bg-background-green-darker'],
    ['KITCHEN_SOLUTION', 'Natural', 'bg-background-green-lighter'],
    ['LIVING_SOLUTION', 'Strong', 'bg-background-pink-darker'],
    ['LIVING_SOLUTION', 'Natural', 'bg-background-pink-lighter'],
    ['BUILTIN_COOKING', 'Strong', 'bg-background-yellow-darker'],
    ['BUILTIN_COOKING', 'Natural', 'bg-background-yellow-lighter'],
    ['COMPONENT_SOLUTION', 'Strong', 'bg-background-blue-darker'],
    ['COMPONENT_SOLUTION', 'Natural', 'bg-background-blue-lighter'],
  ] as const)(
    'property가 %s이고 tone이 %s이면 %s 배경 클래스가 적용된다',
    (businessDivision, tone, expectedClass) => {
      render(<SingleBadge businessDivision={businessDivision} tone={tone} />);

      expect(
        screen.getByText(BUSINESS_DIVISION_LABELS[businessDivision])
      ).toHaveClass(expectedClass);
    }
  );

  it.each([
    'KITCHEN_SOLUTION',
    'LIVING_SOLUTION',
    'BUILTIN_COOKING',
    'COMPONENT_SOLUTION',
  ] as const)(
    'tone이 Strong이면 property가 %s여도 텍스트 색은 항상 흰색이다',
    (businessDivision) => {
      render(<SingleBadge businessDivision={businessDivision} tone="Strong" />);

      expect(
        screen.getByText(BUSINESS_DIVISION_LABELS[businessDivision])
      ).toHaveClass('text-foreground-normal-reverse');
    }
  );

  it.each([
    ['KITCHEN_SOLUTION', 'text-foreground-green'],
    ['LIVING_SOLUTION', 'text-foreground-pink'],
    ['BUILTIN_COOKING', 'text-foreground-yellow'],
    ['COMPONENT_SOLUTION', 'text-foreground-blue'],
  ] as const)(
    'tone이 Natural이면 property가 %s일 때 %s 텍스트 색이 적용된다',
    (businessDivision, expectedTextClass) => {
      render(
        <SingleBadge businessDivision={businessDivision} tone="Natural" />
      );

      expect(
        screen.getByText(BUSINESS_DIVISION_LABELS[businessDivision])
      ).toHaveClass(expectedTextClass);
    }
  );

  it.each([
    ['M', 'h-8', 'text-body-1'],
    ['S', 'h-6', 'text-body-4'],
  ] as const)(
    'size가 %s이면 %s %s 클래스가 적용된다',
    (size, heightClass, fontClass) => {
      render(<SingleBadge businessDivision="KITCHEN_SOLUTION" size={size} />);

      expect(
        screen.getByText(BUSINESS_DIVISION_LABELS.KITCHEN_SOLUTION)
      ).toHaveClass(heightClass, fontClass);
    }
  );

  it.each([
    'KITCHEN_SOLUTION',
    'LIVING_SOLUTION',
    'BUILTIN_COOKING',
    'COMPONENT_SOLUTION',
  ] as const)(
    '렌더된 텍스트는 businessDivision 값 %s의 한글 라벨과 동일하다',
    (businessDivision) => {
      render(<SingleBadge businessDivision={businessDivision} />);

      expect(
        screen.getByText(BUSINESS_DIVISION_LABELS[businessDivision])
      ).toBeInTheDocument();
    }
  );

  it('className prop 전달 시 해당 클래스가 포함된다', () => {
    render(
      <SingleBadge
        businessDivision="KITCHEN_SOLUTION"
        className="custom-class"
      />
    );

    expect(
      screen.getByText(BUSINESS_DIVISION_LABELS.KITCHEN_SOLUTION)
    ).toHaveClass('custom-class');
  });
});
