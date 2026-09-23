import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { PositioningMap } from '@/widgets/seed-pool/positioning/PositioningMap';
import type { BusinessDivision } from '@/types/businessDivision';

const emptyDivisionCounts: Record<BusinessDivision, number> = {
  KITCHEN_SOLUTION: 0,
  LIVING_SOLUTION: 0,
  COMPONENT_SOLUTION: 0,
  BUILTIN_COOKING: 0,
};

const defaultProps = {
  title: 'AI 냉장고',
  date: '2024.05.01',
  signal: 3,
  divisionCounts: emptyDivisionCounts,
};

describe('PositioningMap', () => {
  it('title과 date · signal개 신호 텍스트가 그대로 렌더된다', () => {
    render(<PositioningMap {...defaultProps} />);

    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
    expect(screen.getByText('2024.05.01 · 3개 신호')).toBeInTheDocument();
  });

  it('"자세히" 버튼 클릭 시 onDetailClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleDetailClick = vi.fn();
    render(
      <PositioningMap {...defaultProps} onDetailClick={handleDetailClick} />
    );

    await user.click(screen.getByRole('button', { name: '자세히' }));

    expect(handleDetailClick).toHaveBeenCalledTimes(1);
  });

  it('삭제 버튼 클릭 시 onDeleteClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleDeleteClick = vi.fn();
    render(
      <PositioningMap {...defaultProps} onDeleteClick={handleDeleteClick} />
    );

    await user.click(screen.getByRole('button', { name: '삭제' }));

    expect(handleDeleteClick).toHaveBeenCalledTimes(1);
  });

  it('divisionCounts 각 사업부별 개수 합만큼 점이 렌더된다', () => {
    const { container } = render(
      <PositioningMap
        {...defaultProps}
        divisionCounts={{
          KITCHEN_SOLUTION: 2,
          LIVING_SOLUTION: 1,
          COMPONENT_SOLUTION: 0,
          BUILTIN_COOKING: 1,
        }}
      />
    );

    expect(container.querySelectorAll('span')).toHaveLength(4);
  });

  it('사업부별 1개씩 있으면 점이 리빙->키친->빌트인/쿠킹->부품 순서의 색상 클래스로 렌더된다', () => {
    const { container } = render(
      <PositioningMap
        {...defaultProps}
        divisionCounts={{
          KITCHEN_SOLUTION: 1,
          LIVING_SOLUTION: 1,
          COMPONENT_SOLUTION: 1,
          BUILTIN_COOKING: 1,
        }}
      />
    );

    const dots = container.querySelectorAll('span');
    expect(dots[0]).toHaveClass('bg-background-pink-darker');
    expect(dots[1]).toHaveClass('bg-background-green-darker');
    expect(dots[2]).toHaveClass('bg-background-yellow-darker');
    expect(dots[3]).toHaveClass('bg-background-blue-darker');
  });

  it('일부 사업부만 존재하면 해당 사업부의 점만 순서대로 개수만큼 렌더된다', () => {
    const { container } = render(
      <PositioningMap
        {...defaultProps}
        divisionCounts={{
          KITCHEN_SOLUTION: 2,
          LIVING_SOLUTION: 0,
          COMPONENT_SOLUTION: 1,
          BUILTIN_COOKING: 0,
        }}
      />
    );

    const dots = container.querySelectorAll('span');
    expect(dots).toHaveLength(3);
    expect(dots[0]).toHaveClass('bg-background-green-darker');
    expect(dots[1]).toHaveClass('bg-background-green-darker');
    expect(dots[2]).toHaveClass('bg-background-blue-darker');
  });

  it('divisionCounts가 모두 0이면 점이 하나도 렌더되지 않는다', () => {
    const { container } = render(<PositioningMap {...defaultProps} />);

    expect(container.querySelectorAll('span')).toHaveLength(0);
  });

  it('signal이 0이면 "0개 신호" 텍스트로 렌더된다', () => {
    render(<PositioningMap {...defaultProps} signal={0} />);

    expect(
      screen.getByText(`${defaultProps.date} · 0개 신호`)
    ).toBeInTheDocument();
  });

  it('onDetailClick·onDeleteClick이 없어도 각 버튼 클릭 시 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<PositioningMap {...defaultProps} />);

    await expect(
      user.click(screen.getByRole('button', { name: '자세히' }))
    ).resolves.not.toThrow();
    await expect(
      user.click(screen.getByRole('button', { name: '삭제' }))
    ).resolves.not.toThrow();
  });

  it('className prop 전달 시 wrapper에 커스텀 클래스가 기본 클래스와 함께 포함된다', () => {
    const { container } = render(
      <PositioningMap {...defaultProps} className="custom-class" />
    );

    expect(container.firstChild).toHaveClass('custom-class');
    expect(container.firstChild).toHaveClass('bg-background-normal');
  });

  it('title·date가 빈 문자열이어도 에러 없이 렌더된다', () => {
    render(<PositioningMap {...defaultProps} title="" date="" />);

    expect(screen.getByText('· 3개 신호')).toBeInTheDocument();
  });

  it('selected가 true이면 "열람중" 텍스트가 렌더된다', () => {
    render(<PositioningMap {...defaultProps} selected />);

    expect(screen.getByText('열람중')).toBeInTheDocument();
  });

  it('selected를 넘기지 않으면 "열람중" 텍스트가 렌더되지 않는다', () => {
    render(<PositioningMap {...defaultProps} />);

    expect(screen.queryByText('열람중')).not.toBeInTheDocument();
  });
});
