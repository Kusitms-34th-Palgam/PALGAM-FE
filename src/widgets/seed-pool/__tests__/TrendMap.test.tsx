import { render, screen } from '@testing-library/react';
import type { Seed } from '@/types/seed-pool/seed';
import { TrendMap } from '@/widgets/seed-pool/TrendMap';

function makeSeed(over: Partial<Seed>): Seed {
  return {
    id: 'x',
    name: '트렌드',
    score: 40,
    category: 'kitchen-solution',
    product: '건조기',
    property: '미래사업',
    ...over,
  };
}

describe('TrendMap', () => {
  it('전달한 seed 개수만큼 블록 버튼을 렌더한다', () => {
    render(
      <TrendMap
        seeds={[
          makeSeed({ id: 'a' }),
          makeSeed({ id: 'b' }),
          makeSeed({ id: 'c' }),
        ]}
      />
    );

    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('강도 높은 seed는 큰 블록으로 렌더되어 점수와 트렌드명이 함께 보인다', () => {
    render(
      <TrendMap
        seeds={[makeSeed({ id: 'big', score: 96, name: '살균 건조기' })]}
      />
    );

    expect(screen.getByText('96')).toBeInTheDocument();
    expect(screen.getByText('살균 건조기')).toBeInTheDocument();
  });
});
