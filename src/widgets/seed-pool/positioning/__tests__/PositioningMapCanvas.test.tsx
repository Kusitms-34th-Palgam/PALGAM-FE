import { render, screen } from '@testing-library/react';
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
});
