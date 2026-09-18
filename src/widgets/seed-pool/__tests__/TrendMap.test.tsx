import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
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
    property: 'FUTURE',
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
          makeSeed({ id: 'a', property: 'FUTURE' }),
          makeSeed({ id: 'b', property: 'INNOVATION' }),
          makeSeed({ id: 'c', property: 'INNOVATION' }),
        ]}
        visibleProperties={['FUTURE']}
      />
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(container.querySelectorAll('div[hidden]')).toHaveLength(2);
  });

  it('visibleProducts·visibleProperties를 함께 주면 둘 중 하나라도 안 맞는 블록은 숨긴다', () => {
    const { container } = render(
      <TrendMap
        seeds={[
          makeSeed({ id: 'match', product: '냉장고', property: 'FUTURE' }),
          makeSeed({
            id: 'wrong-product',
            product: '정수기',
            property: 'FUTURE',
          }),
          makeSeed({
            id: 'wrong-property',
            product: '냉장고',
            property: 'INNOVATION',
          }),
        ]}
        visibleProducts={['냉장고']}
        visibleProperties={['FUTURE']}
      />
    );

    expect(screen.getAllByRole('button')).toHaveLength(1);
    expect(container.querySelectorAll('div[hidden]')).toHaveLength(2);
  });

  it('블록을 클릭하면 onSeedClick이 해당 seed id로 호출되고 onEmptyClick은 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const onSeedClick = vi.fn();
    const onEmptyClick = vi.fn();
    render(
      <TrendMap
        seeds={[makeSeed({ id: 'a' })]}
        onSeedClick={onSeedClick}
        onEmptyClick={onEmptyClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(onSeedClick).toHaveBeenCalledWith('a');
    expect(onEmptyClick).not.toHaveBeenCalled();
  });

  it('selectedSeedId와 일치하는 블록은 aria-current가 true다', () => {
    render(
      <TrendMap
        seeds={[makeSeed({ id: 'a' }), makeSeed({ id: 'b' })]}
        selectedSeedId="a"
      />
    );

    expect(screen.getAllByRole('button')[0]).toHaveAttribute(
      'aria-current',
      'true'
    );
    expect(screen.getAllByRole('button')[1]).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('블록이 아닌 빈 영역을 클릭하면 onEmptyClick이 호출된다', () => {
    const onEmptyClick = vi.fn();
    const { container } = render(
      <TrendMap seeds={[makeSeed({ id: 'a' })]} onEmptyClick={onEmptyClick} />
    );

    fireEvent.click(container.firstChild as HTMLElement);

    expect(onEmptyClick).toHaveBeenCalledTimes(1);
  });

  it('캔버스를 드래그(팬)한 직후 발생하는 클릭은 onEmptyClick을 호출하지 않는다', () => {
    // 회귀 테스트: 패널을 열어둔 채 캔버스를 둘러보다 손을 떼는 순간 상세 패널이 닫히는 버그 방지
    const onEmptyClick = vi.fn();
    const { container } = render(
      <TrendMap seeds={[makeSeed({ id: 'a' })]} onEmptyClick={onEmptyClick} />
    );
    const canvas = container.firstChild as HTMLElement;

    fireEvent.pointerDown(canvas, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    fireEvent.pointerMove(canvas, { buttons: 1, clientX: 140, clientY: 180 });
    fireEvent.pointerUp(canvas, { pointerId: 1 });
    fireEvent.click(canvas);

    expect(onEmptyClick).not.toHaveBeenCalled();
  });

  it('캔버스를 드래그(팬)한 직후 블록 버튼 위에서 발생하는 클릭은 onSeedClick을 호출하지 않는다', () => {
    // 회귀 테스트: 팬 캡처가 클릭 이벤트까지 버튼으로 재타겟하지 않는 브라우저가 있어
    // 드래그 후 버튼 위 클릭이 onSeedClick을 발생시키는 것을 막는다 (Block onClick의 wasDragging 체크)
    const onSeedClick = vi.fn();
    const { container } = render(
      <TrendMap seeds={[makeSeed({ id: 'a' })]} onSeedClick={onSeedClick} />
    );
    const canvas = container.firstChild as HTMLElement;
    const block = screen.getByRole('button');

    fireEvent.pointerDown(canvas, {
      button: 0,
      pointerId: 1,
      clientX: 100,
      clientY: 100,
    });
    fireEvent.pointerMove(canvas, { buttons: 1, clientX: 140, clientY: 180 });
    fireEvent.pointerUp(canvas, { pointerId: 1 });
    fireEvent.click(block);

    expect(onSeedClick).not.toHaveBeenCalled();
  });

  it('checkedIds에 포함된 seed id의 블록에 aria-pressed="true"가 적용된다 (포함 안 된 블록은 false)', () => {
    render(
      <TrendMap
        seeds={[
          makeSeed({ id: 'a', name: '체크블록' }),
          makeSeed({ id: 'b', name: '숨김블록' }),
        ]}
        checkedIds={new Set(['a'])}
      />
    );

    expect(screen.getByRole('button', { name: /체크블록/ })).toHaveAttribute(
      'aria-pressed',
      'true'
    );
    expect(screen.getByRole('button', { name: /숨김블록/ })).toHaveAttribute(
      'aria-pressed',
      'false'
    );
  });

  it('centerOnClick={false}일 때 블록 클릭 시 캔버스 컨테이너의 transform이 클릭 전후로 바뀌지 않는다', async () => {
    const user = userEvent.setup();
    const { container } = render(
      <TrendMap seeds={[makeSeed({ id: 'a' })]} centerOnClick={false} />
    );
    const canvasInner =
      container.querySelector<HTMLElement>('.origin-top-left')!;
    const before = canvasInner.style.transform;

    await user.click(screen.getByRole('button'));

    expect(canvasInner.style.transform).toBe(before);
  });
});
