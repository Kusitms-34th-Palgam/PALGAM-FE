import { render, screen, within } from '@testing-library/react';
import { ModalScore } from '@/widgets/seed-pool/ModalScore';

const defaultProps = {
  trustScore: 85,
  repeatabilityScore: 85,
  growthScore: 85,
  sourceDiversityScore: 85,
};

const getRow = (label: string) => screen.getByText(label).closest('div')!;

describe('ModalScore', () => {
  it('기본 props로 렌더 시 신뢰도 점수와 3개 라벨·점수가 화면에 표시된다', () => {
    render(<ModalScore {...defaultProps} />);

    expect(screen.getByText('85점')).toBeInTheDocument();
    expect(screen.getByText('반복성')).toBeInTheDocument();
    expect(screen.getByText('증가성')).toBeInTheDocument();
    expect(screen.getByText('출처 다양성')).toBeInTheDocument();
    expect(screen.getAllByText('85')).toHaveLength(3);
  });

  it('점수가 79점(80 미만)이면 Dark 톤(text-foreground-tetiary, bg-foreground-normal)으로 렌더된다', () => {
    render(<ModalScore {...defaultProps} repeatabilityScore={79} />);

    const row = getRow('반복성');
    expect(within(row).getByText('79')).toHaveClass('text-foreground-tetiary');
    expect(row.querySelector('.h-full')).toHaveClass('bg-foreground-normal');
  });

  it('점수가 정확히 80점이면 Red 톤(text-foreground-primary, bg-foreground-primary)으로 렌더된다', () => {
    render(<ModalScore {...defaultProps} repeatabilityScore={80} />);

    const row = getRow('반복성');
    expect(within(row).getByText('80')).toHaveClass('text-foreground-primary');
    expect(row.querySelector('.h-full')).toHaveClass('bg-foreground-primary');
  });

  it('점수가 81점(80 초과)이면 Red 톤으로 렌더된다', () => {
    render(<ModalScore {...defaultProps} repeatabilityScore={81} />);

    const row = getRow('반복성');
    expect(within(row).getByText('81')).toHaveClass('text-foreground-primary');
    expect(row.querySelector('.h-full')).toHaveClass('bg-foreground-primary');
  });

  it('각 행의 점수가 서로 달라도 행마다 독립적으로 임계값이 판정된다', () => {
    render(
      <ModalScore
        {...defaultProps}
        repeatabilityScore={90}
        growthScore={70}
        sourceDiversityScore={80}
      />
    );

    const repeatabilityRow = getRow('반복성');
    const growthRow = getRow('증가성');
    const sourceDiversityRow = getRow('출처 다양성');

    expect(within(repeatabilityRow).getByText('90')).toHaveClass(
      'text-foreground-primary'
    );
    expect(within(growthRow).getByText('70')).toHaveClass(
      'text-foreground-tetiary'
    );
    expect(within(sourceDiversityRow).getByText('80')).toHaveClass(
      'text-foreground-primary'
    );
  });

  it('className prop 전달 시 커스텀 클래스가 기본 클래스와 함께 병합된다', () => {
    const { container } = render(
      <ModalScore {...defaultProps} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('rounded-lg');
  });
});
