import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { PositioningMapCanvas } from '@/widgets/seed-pool/positioning/PositioningMapCanvas';
import type { Seed } from '@/types/seed-pool/seed';

const seeds: Seed[] = [
  {
    id: 'seed-001',
    name: '유아용품 살균건조기',
    score: 96,
    category: 'kitchen-solution',
    product: '건조기',
    property: 'INNOVATION',
    marketabilityScore: 20,
    lgOpportunityScore: 80,
  },
  {
    id: 'seed-002',
    name: '펫 전용 청소기',
    score: 91,
    category: 'kitchen-solution',
    product: '청소기',
    property: 'FUTURE',
    marketabilityScore: 90,
    lgOpportunityScore: 10,
  },
];

describe('PositioningMapCanvas', () => {
  it('선택된 블록마다 이름이 렌더된다', () => {
    render(<PositioningMapCanvas seeds={seeds} />);

    expect(screen.getByText('유아용품 살균건조기')).toBeInTheDocument();
    expect(screen.getByText('펫 전용 청소기')).toBeInTheDocument();
  });

  it('축 라벨(시장성/LG 기회도)이 함께 렌더된다', () => {
    render(<PositioningMapCanvas seeds={seeds} />);

    expect(screen.getByText('시장성')).toBeInTheDocument();
    expect(screen.getByText('LG 기회도')).toBeInTheDocument();
  });

  it('선택된 블록이 없으면 배경만 렌더되고 에러가 발생하지 않는다', () => {
    expect(() => render(<PositioningMapCanvas seeds={[]} />)).not.toThrow();
  });

  it('marketabilityScore·lgOpportunityScore가 없는 시드도 에러 없이 렌더된다', () => {
    const seedWithoutAxisScores: Seed = {
      id: 'seed-003',
      name: '축 점수 없는 시드',
      score: 70,
      category: 'kitchen-solution',
      product: '냉장고',
      property: 'STABLE',
    };

    expect(() =>
      render(<PositioningMapCanvas seeds={[seedWithoutAxisScores]} />)
    ).not.toThrow();
    expect(screen.getByText('축 점수 없는 시드')).toBeInTheDocument();
  });

  describe('블록 선택', () => {
    it('블록을 클릭하면 onSeedClick이 해당 id로 호출된다', async () => {
      const user = userEvent.setup();
      const handleSeedClick = vi.fn();
      render(
        <PositioningMapCanvas seeds={seeds} onSeedClick={handleSeedClick} />
      );

      await user.click(screen.getByText('유아용품 살균건조기'));

      expect(handleSeedClick).toHaveBeenCalledWith('seed-001');
    });

    it('블록 클릭 시 패널 폭을 뺀 가시 영역 중앙으로 이동하는 pan이 걸린다', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <PositioningMapCanvas
          seeds={seeds}
          onSeedClick={() => {}}
          panelReservedWidth={500}
        />
      );
      const content = container.firstElementChild!.firstElementChild!;
      const before = (content as HTMLElement).style.transform;

      await user.click(screen.getByText('유아용품 살균건조기'));

      // jsdom은 rect가 전부 0이라 dx = -reserved/2 = -250 — 패널 폭이 pan에 반영된다
      expect((content as HTMLElement).style.transform).not.toBe(before);
      expect((content as HTMLElement).style.transform).toContain(
        'translate(-250px'
      );
    });

    it('빈 영역을 클릭하면 onEmptyClick이, 블록 클릭에는 호출되지 않는다', async () => {
      const user = userEvent.setup();
      const handleEmptyClick = vi.fn();
      const { container } = render(
        <PositioningMapCanvas seeds={seeds} onEmptyClick={handleEmptyClick} />
      );

      await user.click(screen.getByText('유아용품 살균건조기'));
      expect(handleEmptyClick).not.toHaveBeenCalled();

      await user.click(container.firstElementChild as HTMLElement);
      expect(handleEmptyClick).toHaveBeenCalledTimes(1);
    });

    it('selectedSeedId인 블록만 select 상태(aria-current)가 되고 사분면이 강조된다', () => {
      render(<PositioningMapCanvas seeds={seeds} selectedSeedId="seed-001" />);

      const buttons = screen.getAllByRole('button');
      expect(
        buttons.filter((b) => b.getAttribute('aria-current') === 'true')
      ).toHaveLength(1);
      expect(screen.getByTestId('highlighted-quadrant')).toBeInTheDocument();
    });

    it('선택된 블록이 없으면 사분면 강조가 없다', () => {
      render(<PositioningMapCanvas seeds={seeds} />);

      expect(screen.queryByTestId('highlighted-quadrant')).toBeNull();
    });
  });
});
