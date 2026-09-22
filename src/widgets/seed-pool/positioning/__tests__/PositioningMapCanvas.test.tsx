import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { PositioningMapCanvas } from '@/widgets/seed-pool/positioning/PositioningMapCanvas';
import type { PositioningMapPreviewBlock } from '@/types/positioningMaps/positioningMaps';

const blocks: PositioningMapPreviewBlock[] = [
  {
    blockId: 1,
    title: '유아용품 살균건조기',
    keywords: ['dryer', '건조기'],
    businessDivision: 'LIVING_SOLUTION',
    overallScore: 96,
    relativeX: 0.8,
    relativeY: 0.7,
    coordinateStatus: 'READY',
    displayOrder: 1,
  },
  {
    blockId: 2,
    title: '펫 전용 청소기',
    keywords: ['vacuum', '청소기'],
    businessDivision: 'KITCHEN_SOLUTION',
    overallScore: 91,
    relativeX: 0.3,
    relativeY: 0.4,
    coordinateStatus: 'READY',
    displayOrder: 2,
  },
];

describe('PositioningMapCanvas', () => {
  it('선택된 블록마다 이름이 렌더된다', () => {
    render(<PositioningMapCanvas blocks={blocks} />);

    expect(screen.getByText('유아용품 살균건조기')).toBeInTheDocument();
    expect(screen.getByText('펫 전용 청소기')).toBeInTheDocument();
  });

  it('축 라벨(시장성/LG 기회도)이 함께 렌더된다', () => {
    render(<PositioningMapCanvas blocks={blocks} />);

    expect(screen.getByText('시장성')).toBeInTheDocument();
    expect(screen.getByText('LG 기회도')).toBeInTheDocument();
  });

  it('선택된 블록이 없으면 배경만 렌더되고 에러가 발생하지 않는다', () => {
    expect(() => render(<PositioningMapCanvas blocks={[]} />)).not.toThrow();
  });

  describe('블록 선택', () => {
    it('블록을 클릭하면 onSeedClick이 해당 id로 호출된다', async () => {
      const user = userEvent.setup();
      const handleSeedClick = vi.fn();
      render(
        <PositioningMapCanvas blocks={blocks} onSeedClick={handleSeedClick} />
      );

      await user.click(screen.getByText('유아용품 살균건조기'));

      expect(handleSeedClick).toHaveBeenCalledWith(1);
    });

    it('블록 클릭 시 패널 폭을 뺀 가시 영역 중앙으로 이동하는 pan이 걸린다', async () => {
      const user = userEvent.setup();
      const { container } = render(
        <PositioningMapCanvas
          blocks={blocks}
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
        <PositioningMapCanvas blocks={blocks} onEmptyClick={handleEmptyClick} />
      );

      await user.click(screen.getByText('유아용품 살균건조기'));
      expect(handleEmptyClick).not.toHaveBeenCalled();

      await user.click(container.firstElementChild as HTMLElement);
      expect(handleEmptyClick).toHaveBeenCalledTimes(1);
    });

    it('selectedSeedId인 블록만 select 상태(aria-current)가 되고 사분면이 강조된다', () => {
      render(<PositioningMapCanvas blocks={blocks} selectedSeedId={1} />);

      const buttons = screen.getAllByRole('button');
      expect(
        buttons.filter((b) => b.getAttribute('aria-current') === 'true')
      ).toHaveLength(1);
      expect(screen.getByTestId('highlighted-quadrant')).toBeInTheDocument();
    });

    it('선택된 블록이 없으면 사분면 강조가 없다', () => {
      render(<PositioningMapCanvas blocks={blocks} />);

      expect(screen.queryByTestId('highlighted-quadrant')).toBeNull();
    });
  });
});
