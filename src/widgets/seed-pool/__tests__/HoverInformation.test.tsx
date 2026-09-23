import { render, screen } from '@testing-library/react';
import { BUSINESS_DIVISION_LABELS } from '@/types/businessDivision';
import { HoverInformation } from '@/widgets/seed-pool/HoverInformation';

describe('HoverInformation', () => {
  it('기본 props로 렌더링하면 제목, 점수, 해시태그 텍스트가 화면에 표시된다', () => {
    render(
      <HoverInformation
        businessDivision="KITCHEN_SOLUTION"
        score={87}
        title="스마트 냉장고 시장 진출"
        hashtags={['AI', '가전']}
      />
    );

    expect(screen.getByText('스마트 냉장고 시장 진출')).toBeInTheDocument();
    expect(screen.getByText('87점')).toBeInTheDocument();
    expect(screen.getByText('#AI')).toBeInTheDocument();
    expect(screen.getByText('#가전')).toBeInTheDocument();
  });

  it('score가 null이면 점수 대신 미산출로 표시된다', () => {
    render(
      <HoverInformation
        businessDivision="KITCHEN_SOLUTION"
        score={null}
        title="스마트 냉장고 시장 진출"
        hashtags={['AI']}
      />
    );

    expect(screen.getByText('미산출')).toBeInTheDocument();
  });

  it('hashtags가 빈 배열이면 크래시 없이 제목과 점수는 정상 표시된다', () => {
    render(
      <HoverInformation
        businessDivision="KITCHEN_SOLUTION"
        score={87}
        title="스마트 냉장고 시장 진출"
        hashtags={[]}
      />
    );

    expect(screen.getByText('스마트 냉장고 시장 진출')).toBeInTheDocument();
    expect(screen.getByText('87점')).toBeInTheDocument();
  });

  it.each([
    'KITCHEN_SOLUTION',
    'LIVING_SOLUTION',
    'BUILTIN_COOKING',
    'COMPONENT_SOLUTION',
  ] as const)(
    'property가 %s이면 해당 배지 텍스트가 노출된다',
    (businessDivision) => {
      render(
        <HoverInformation
          businessDivision={businessDivision}
          score={87}
          title="스마트 냉장고 시장 진출"
          hashtags={['AI']}
        />
      );

      expect(
        screen.getByText(BUSINESS_DIVISION_LABELS[businessDivision])
      ).toBeInTheDocument();
    }
  );

  it('className prop 전달 시 기존 클래스와 병합된다', () => {
    const { container } = render(
      <HoverInformation
        businessDivision="KITCHEN_SOLUTION"
        score={87}
        title="스마트 냉장고 시장 진출"
        hashtags={['AI']}
        className="custom-class"
      />
    );
    const wrapper = container.firstElementChild as HTMLElement;

    expect(wrapper).toHaveClass('custom-class');
    expect(wrapper).toHaveClass('bg-background-secondary-inverse');
  });
});
