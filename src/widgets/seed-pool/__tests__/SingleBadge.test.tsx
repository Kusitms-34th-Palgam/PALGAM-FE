import { render, screen } from '@testing-library/react';
import { SingleBadge } from '@/widgets/seed-pool/SingleBadge';

describe('SingleBadge', () => {
  it('property만 전달하면 기본값(size=M, tone=Strong) 클래스가 적용된다', () => {
    render(<SingleBadge property="미래사업" />);

    expect(screen.getByText('미래사업')).toHaveClass(
      'h-8',
      'text-body-1',
      'bg-background-pink-darker',
      'text-foreground-normal-reverse'
    );
  });

  it.each([
    ['미래사업', 'Strong', 'bg-background-pink-darker'],
    ['미래사업', 'Natural', 'bg-background-pink-lighter'],
    ['혁신사업', 'Strong', 'bg-background-green-darker'],
    ['혁신사업', 'Natural', 'bg-background-green-lighter'],
    ['안정사업', 'Strong', 'bg-background-yellow-darker'],
    ['안정사업', 'Natural', 'bg-background-yellow-lighter'],
    ['확장사업', 'Strong', 'bg-background-blue-darker'],
    ['확장사업', 'Natural', 'bg-background-blue-lighter'],
  ] as const)(
    'property가 %s이고 tone이 %s이면 %s 배경 클래스가 적용된다',
    (property, tone, expectedClass) => {
      render(<SingleBadge property={property} tone={tone} />);

      expect(screen.getByText(property)).toHaveClass(expectedClass);
    }
  );

  it.each(['미래사업', '혁신사업', '안정사업', '확장사업'] as const)(
    'tone이 Strong이면 property가 %s여도 텍스트 색은 항상 흰색이다',
    (property) => {
      render(<SingleBadge property={property} tone="Strong" />);

      expect(screen.getByText(property)).toHaveClass(
        'text-foreground-normal-reverse'
      );
    }
  );

  it.each([
    ['미래사업', 'text-foreground-pink'],
    ['혁신사업', 'text-foreground-green'],
    ['안정사업', 'text-foreground-yellow'],
    ['확장사업', 'text-foreground-blue'],
  ] as const)(
    'tone이 Natural이면 property가 %s일 때 %s 텍스트 색이 적용된다',
    (property, expectedTextClass) => {
      render(<SingleBadge property={property} tone="Natural" />);

      expect(screen.getByText(property)).toHaveClass(expectedTextClass);
    }
  );

  it.each([
    ['M', 'h-8', 'text-body-1'],
    ['S', 'h-6', 'text-body-4'],
  ] as const)(
    'size가 %s이면 %s %s 클래스가 적용된다',
    (size, heightClass, fontClass) => {
      render(<SingleBadge property="미래사업" size={size} />);

      expect(screen.getByText('미래사업')).toHaveClass(heightClass, fontClass);
    }
  );

  it.each(['미래사업', '혁신사업', '안정사업', '확장사업'] as const)(
    '렌더된 텍스트는 property 값 %s와 동일하다',
    (property) => {
      render(<SingleBadge property={property} />);

      expect(screen.getByText(property)).toBeInTheDocument();
    }
  );

  it('className prop 전달 시 해당 클래스가 포함된다', () => {
    render(<SingleBadge property="미래사업" className="custom-class" />);

    expect(screen.getByText('미래사업')).toHaveClass('custom-class');
  });
});
