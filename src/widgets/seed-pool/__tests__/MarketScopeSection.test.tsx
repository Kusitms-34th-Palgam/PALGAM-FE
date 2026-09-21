import { render, screen } from '@testing-library/react';
import { MarketScopeSection } from '@/widgets/seed-pool/MarketScopeSection';

const defaultProps = {
  scopeType: 'adjacent' as const,
  scopeLabel: '인접 시장 참고',
  geography: '글로벌',
  currency: 'USD',
  baseYear: 2025,
};

describe('MarketScopeSection', () => {
  it('scopeLabel이 뱃지 문구로 표시된다', () => {
    render(<MarketScopeSection {...defaultProps} />);

    expect(screen.getByText('인접 시장 참고')).toBeInTheDocument();
  });

  it('direct이면 뱃지가 green 계열 색이다', () => {
    render(
      <MarketScopeSection
        {...defaultProps}
        scopeType="direct"
        scopeLabel="일치하는 시장"
      />
    );

    expect(screen.getByText('일치하는 시장')).toHaveClass(
      'bg-background-green-lighter',
      'text-foreground-green'
    );
  });

  it('adjacent이면 뱃지가 blue 계열 색이다', () => {
    render(<MarketScopeSection {...defaultProps} />);

    expect(screen.getByText('인접 시장 참고')).toHaveClass(
      'bg-background-blue-lighter',
      'text-foreground-blue'
    );
  });

  it('unresolved이면 green·blue 색 없이 회색 기본 뱃지다', () => {
    render(
      <MarketScopeSection
        {...defaultProps}
        scopeType="unresolved"
        scopeLabel="시장 범위 확인 중"
      />
    );

    const badge = screen.getByText('시장 범위 확인 중');
    expect(badge).toHaveClass('bg-background-tetiary');
    expect(badge).not.toHaveClass(
      'bg-background-green-lighter',
      'bg-background-blue-lighter'
    );
  });

  it('지역·통화·기준연도 값이 각 칸에 표시된다', () => {
    render(<MarketScopeSection {...defaultProps} />);

    expect(screen.getByText('지역').nextElementSibling).toHaveTextContent(
      '글로벌'
    );
    expect(screen.getByText('통화').nextElementSibling).toHaveTextContent(
      'USD'
    );
    expect(screen.getByText('기준연도').nextElementSibling).toHaveTextContent(
      '2025'
    );
  });

  it('값이 null인 칸만 "-"로 표시한다', () => {
    const { rerender } = render(
      <MarketScopeSection {...defaultProps} geography={null} />
    );
    expect(screen.getAllByText('-')).toHaveLength(1);
    expect(screen.getByText('USD')).toBeInTheDocument();

    rerender(
      <MarketScopeSection
        {...defaultProps}
        geography={null}
        currency={null}
        baseYear={null}
      />
    );
    expect(screen.getAllByText('-')).toHaveLength(3);
  });
});
