import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { PositioningMap } from '@/widgets/seed-pool/positioning/PositioningMap';
import type { BusinessDivision } from '@/types/businessDivision';

const emptySignalsByProperty: Record<BusinessDivision, string[]> = {
  KITCHEN_SOLUTION: [],
  LIVING_SOLUTION: [],
  COMPONENT_SOLUTION: [],
  BUILTIN_COOKING: [],
};

const defaultProps = {
  title: 'AI 냉장고',
  date: '2024.05.01',
  signal: 3,
  signalsByDivision: emptySignalsByProperty,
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

  it('복사 버튼 클릭 시 onCopyClick이 1회 호출된다', async () => {
    const user = userEvent.setup();
    const handleCopyClick = vi.fn();
    render(<PositioningMap {...defaultProps} onCopyClick={handleCopyClick} />);

    await user.click(screen.getByRole('button', { name: '복사' }));

    expect(handleCopyClick).toHaveBeenCalledTimes(1);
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

  it('signalsByDivision 각 사업부별 배열 길이 합만큼 점이 렌더된다', () => {
    const { container } = render(
      <PositioningMap
        {...defaultProps}
        signalsByDivision={{
          KITCHEN_SOLUTION: ['a', 'b'],
          LIVING_SOLUTION: ['c'],
          COMPONENT_SOLUTION: [],
          BUILTIN_COOKING: ['d'],
        }}
      />
    );

    expect(container.querySelectorAll('span')).toHaveLength(4);
  });

  it('사업부별 1개씩 있으면 점이 키친->리빙->빌트인/쿠킹->부품 순서의 색상 클래스로 렌더된다', () => {
    const { container } = render(
      <PositioningMap
        {...defaultProps}
        signalsByDivision={{
          KITCHEN_SOLUTION: ['a'],
          LIVING_SOLUTION: ['b'],
          COMPONENT_SOLUTION: ['c'],
          BUILTIN_COOKING: ['d'],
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
        signalsByDivision={{
          KITCHEN_SOLUTION: ['a', 'b'],
          LIVING_SOLUTION: [],
          COMPONENT_SOLUTION: ['c'],
          BUILTIN_COOKING: [],
        }}
      />
    );

    const dots = container.querySelectorAll('span');
    expect(dots).toHaveLength(3);
    expect(dots[0]).toHaveClass('bg-background-pink-darker');
    expect(dots[1]).toHaveClass('bg-background-pink-darker');
    expect(dots[2]).toHaveClass('bg-background-blue-darker');
  });

  it('signalsByDivision가 모두 빈 배열이면 점이 하나도 렌더되지 않는다', () => {
    const { container } = render(<PositioningMap {...defaultProps} />);

    expect(container.querySelectorAll('span')).toHaveLength(0);
  });

  it('signalsByDivision을 아예 넘기지 않아도(optional) 점 없이 에러 없이 렌더된다', () => {
    const { title, date, signal } = defaultProps;
    const { container } = render(
      <PositioningMap title={title} date={date} signal={signal} />
    );

    expect(container.querySelectorAll('span')).toHaveLength(0);
    expect(screen.getByText('AI 냉장고')).toBeInTheDocument();
  });

  it('signal이 0이면 "0개 신호" 텍스트로 렌더된다', () => {
    render(<PositioningMap {...defaultProps} signal={0} />);

    expect(
      screen.getByText(`${defaultProps.date} · 0개 신호`)
    ).toBeInTheDocument();
  });

  it('onDetailClick·onCopyClick·onDeleteClick이 없어도 각 버튼 클릭 시 에러 없이 동작한다', async () => {
    const user = userEvent.setup();
    render(<PositioningMap {...defaultProps} />);

    await expect(
      user.click(screen.getByRole('button', { name: '자세히' }))
    ).resolves.not.toThrow();
    await expect(
      user.click(screen.getByRole('button', { name: '복사' }))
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
