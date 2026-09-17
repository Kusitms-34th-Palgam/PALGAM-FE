import { render, screen } from '@testing-library/react';
import { SEED_POOL_PROPERTY_LABEL } from '@/constants/seedPoolPropertyLabel';
import { SingleBadge } from '@/components/SingleBadge';

describe('SingleBadge', () => {
  it('property만 전달하면 기본값(size=M, tone=Strong) 클래스가 적용된다', () => {
    render(<SingleBadge property="FUTURE" />);

    expect(screen.getByText(SEED_POOL_PROPERTY_LABEL.FUTURE)).toHaveClass(
      'h-8',
      'text-body-1',
      'bg-background-pink-darker',
      'text-foreground-normal-reverse'
    );
  });

  it.each([
    ['FUTURE', 'Strong', 'bg-background-pink-darker'],
    ['FUTURE', 'Natural', 'bg-background-pink-lighter'],
    ['INNOVATION', 'Strong', 'bg-background-green-darker'],
    ['INNOVATION', 'Natural', 'bg-background-green-lighter'],
    ['STABLE', 'Strong', 'bg-background-yellow-darker'],
    ['STABLE', 'Natural', 'bg-background-yellow-lighter'],
    ['EXPANSION', 'Strong', 'bg-background-blue-darker'],
    ['EXPANSION', 'Natural', 'bg-background-blue-lighter'],
  ] as const)(
    'property가 %s이고 tone이 %s이면 %s 배경 클래스가 적용된다',
    (property, tone, expectedClass) => {
      render(<SingleBadge property={property} tone={tone} />);

      expect(screen.getByText(SEED_POOL_PROPERTY_LABEL[property])).toHaveClass(
        expectedClass
      );
    }
  );

  it.each(['FUTURE', 'INNOVATION', 'STABLE', 'EXPANSION'] as const)(
    'tone이 Strong이면 property가 %s여도 텍스트 색은 항상 흰색이다',
    (property) => {
      render(<SingleBadge property={property} tone="Strong" />);

      expect(screen.getByText(SEED_POOL_PROPERTY_LABEL[property])).toHaveClass(
        'text-foreground-normal-reverse'
      );
    }
  );

  it.each([
    ['FUTURE', 'text-foreground-pink'],
    ['INNOVATION', 'text-foreground-green'],
    ['STABLE', 'text-foreground-yellow'],
    ['EXPANSION', 'text-foreground-blue'],
  ] as const)(
    'tone이 Natural이면 property가 %s일 때 %s 텍스트 색이 적용된다',
    (property, expectedTextClass) => {
      render(<SingleBadge property={property} tone="Natural" />);

      expect(screen.getByText(SEED_POOL_PROPERTY_LABEL[property])).toHaveClass(
        expectedTextClass
      );
    }
  );

  it.each([
    ['M', 'h-8', 'text-body-1'],
    ['S', 'h-6', 'text-body-4'],
  ] as const)(
    'size가 %s이면 %s %s 클래스가 적용된다',
    (size, heightClass, fontClass) => {
      render(<SingleBadge property="FUTURE" size={size} />);

      expect(screen.getByText(SEED_POOL_PROPERTY_LABEL.FUTURE)).toHaveClass(
        heightClass,
        fontClass
      );
    }
  );

  it.each(['FUTURE', 'INNOVATION', 'STABLE', 'EXPANSION'] as const)(
    '렌더된 텍스트는 property 값 %s의 한글 라벨과 동일하다',
    (property) => {
      render(<SingleBadge property={property} />);

      expect(
        screen.getByText(SEED_POOL_PROPERTY_LABEL[property])
      ).toBeInTheDocument();
    }
  );

  it('className prop 전달 시 해당 클래스가 포함된다', () => {
    render(<SingleBadge property="FUTURE" className="custom-class" />);

    expect(screen.getByText(SEED_POOL_PROPERTY_LABEL.FUTURE)).toHaveClass(
      'custom-class'
    );
  });
});
