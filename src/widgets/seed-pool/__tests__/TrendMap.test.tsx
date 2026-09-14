import { render, screen } from '@testing-library/react';
import type { Seed } from '@/types/seed-pool/seed';
import { CELL_PX } from '@/utils/seedPoolLayout';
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

  it('블록 래퍼는 격자(CELL_PX 배수)에 스냅되고 서로 다른 셀에 놓인다', () => {
    const { container } = render(
      <TrendMap
        seeds={[
          makeSeed({ id: 'a', score: 96 }),
          makeSeed({ id: 'b', score: 40 }),
          makeSeed({ id: 'c', score: 40 }),
        ]}
      />
    );
    const wrappers = [
      ...container.querySelectorAll<HTMLElement>('div.absolute'),
    ];
    const positions = wrappers
      .filter((el) => el.style.left !== '')
      .map((el) => `${parseInt(el.style.left)},${parseInt(el.style.top)}`);

    expect(positions).toHaveLength(3);
    expect(new Set(positions).size).toBe(3); // 셀 중복 없음
    for (const el of wrappers.filter((w) => w.style.left !== '')) {
      expect(parseInt(el.style.left) % CELL_PX).toBe(0);
      expect(parseInt(el.style.top) % CELL_PX).toBe(0);
    }
  });

  it('frame prop을 주면 사업부 라벨과 개수 칩을 렌더한다', () => {
    render(
      <TrendMap
        layoutMode="business"
        seeds={[makeSeed({ id: 'a' }), makeSeed({ id: 'b' })]}
        frame={{ label: '키친솔루션사업부', products: [], count: 2 }}
      />
    );

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('2개')).toBeInTheDocument();
  });

  it('visibleProducts에 없는 product의 블록은 접근 트리에서 숨긴다 (DOM에는 남음)', () => {
    const { container } = render(
      <TrendMap
        layoutMode="business"
        seeds={[
          makeSeed({ id: 'a', product: '냉장고' }),
          makeSeed({ id: 'b', product: '정수기' }),
          makeSeed({ id: 'c', product: '정수기' }),
        ]}
        visibleProducts={['냉장고']}
      />
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(container.querySelectorAll('div[hidden]')).toHaveLength(2);
  });

  it('visibleProperties에 없는 property의 블록은 접근 트리에서 숨긴다 (DOM에는 남음)', () => {
    const { container } = render(
      <TrendMap
        seeds={[
          makeSeed({ id: 'a', property: '미래사업' }),
          makeSeed({ id: 'b', property: '혁신사업' }),
          makeSeed({ id: 'c', property: '혁신사업' }),
        ]}
        visibleProperties={['미래사업']}
      />
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(container.querySelectorAll('div[hidden]')).toHaveLength(2);
  });

  it('visibleProducts·visibleProperties를 함께 주면 둘 중 하나라도 안 맞는 블록은 숨긴다', () => {
    const { container } = render(
      <TrendMap
        seeds={[
          makeSeed({ id: 'match', product: '냉장고', property: '미래사업' }),
          makeSeed({
            id: 'wrong-product',
            product: '정수기',
            property: '미래사업',
          }),
          makeSeed({
            id: 'wrong-property',
            product: '냉장고',
            property: '혁신사업',
          }),
        ]}
        visibleProducts={['냉장고']}
        visibleProperties={['미래사업']}
      />
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(container.querySelectorAll('div[hidden]')).toHaveLength(2);
  });
});
