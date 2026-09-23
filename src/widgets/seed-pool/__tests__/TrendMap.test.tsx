import { fireEvent, render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { MOCK_BLOCK_LIST_ITEMS } from '@/mocks/handlers';
import type { BlockListItem } from '@/types/blocks/blocks';
import { CELL_PX } from '@/utils/seedPoolLayout';
import { TrendMap } from '@/widgets/seed-pool/TrendMap';

function makeSeed(over: Partial<BlockListItem>): BlockListItem {
  return {
    ...MOCK_BLOCK_LIST_ITEMS[0],
    id: 0,
    title: '트렌드',
    overallScore: 40,
    keywords: ['kitchen', '건조기'],
    businessDivision: 'KITCHEN_SOLUTION',
    ...over,
  };
}

describe('TrendMap', () => {
  it('전달한 seed 개수만큼 블록 버튼을 렌더한다', () => {
    render(
      <TrendMap
        seeds={[makeSeed({ id: 1 }), makeSeed({ id: 2 }), makeSeed({ id: 3 })]}
      />
    );

    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('isLoading이면 스피너를 렌더한다', () => {
    render(<TrendMap seeds={[]} isLoading />);

    expect(screen.queryByRole('button')).not.toBeInTheDocument();
    expect(screen.getByRole('status', { name: '로딩 중' })).toBeInTheDocument();
  });

  it('로딩 중 마운트되어도 데이터 도착 후 Alt+휠 줌 리스너가 동작한다', () => {
    const { container, rerender } = render(<TrendMap seeds={[]} isLoading />);
    rerender(<TrendMap seeds={[makeSeed({ id: 1 })]} />);

    const canvas = container.firstElementChild as HTMLElement;
    const content = canvas.querySelector<HTMLElement>('.origin-top-left')!;
    const before = content.style.transform;
    fireEvent.wheel(canvas, { altKey: true, deltaY: -100 });

    expect(content.style.transform).not.toBe(before);
  });

  it('isError이면 조회 실패 문구를 렌더한다', () => {
    render(<TrendMap seeds={[]} isError />);

    expect(screen.getByText('불러오지 못했습니다')).toBeInTheDocument();
  });

  it('강도 높은 seed는 큰 블록으로 렌더되어 점수와 트렌드명이 함께 보인다', () => {
    render(
      <TrendMap
        seeds={[makeSeed({ id: 4, overallScore: 96, title: '살균 건조기' })]}
      />
    );

    expect(screen.getByText('96')).toBeInTheDocument();
    expect(screen.getByText('살균 건조기')).toBeInTheDocument();
  });

  it('블록 래퍼는 격자(CELL_PX 배수)에 스냅되고 서로 다른 셀에 놓인다', () => {
    const { container } = render(
      <TrendMap
        seeds={[
          makeSeed({ id: 1, overallScore: 96 }),
          makeSeed({ id: 2, overallScore: 40 }),
          makeSeed({ id: 3, overallScore: 40 }),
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
        seeds={[
          makeSeed({ id: 1, businessDivision: 'LIVING_SOLUTION' }),
          makeSeed({ id: 2, businessDivision: 'LIVING_SOLUTION' }),
        ]}
        frame={{ label: '키친솔루션사업부', count: 2 }}
      />
    );

    expect(screen.getByText('키친솔루션사업부')).toBeInTheDocument();
    expect(screen.getByText('2개')).toBeInTheDocument();
  });

  it('블록을 클릭하면 onSeedClick이 해당 seed id로 호출되고 onEmptyClick은 호출되지 않는다', async () => {
    const user = userEvent.setup();
    const onSeedClick = vi.fn();
    const onEmptyClick = vi.fn();
    render(
      <TrendMap
        seeds={[makeSeed({ id: 1 })]}
        onSeedClick={onSeedClick}
        onEmptyClick={onEmptyClick}
      />
    );

    await user.click(screen.getByRole('button'));

    expect(onSeedClick).toHaveBeenCalledWith(1);
    expect(onEmptyClick).not.toHaveBeenCalled();
  });

  it('블록에 마우스를 올리면 onSeedHover가 해당 seed id로 호출된다', async () => {
    const user = userEvent.setup();
    const onSeedHover = vi.fn();
    render(
      <TrendMap seeds={[makeSeed({ id: 1 })]} onSeedHover={onSeedHover} />
    );

    await user.hover(screen.getByRole('button'));

    expect(onSeedHover).toHaveBeenCalledWith(1);
  });

  it('캔버스를 드래그(팬)한 직후 블록 위에서 발생하는 마우스 오버는 onSeedHover를 호출하지 않는다', () => {
    // 패닝 중 지나치는 블록마다 상세 프리패치가 발생하지 않도록 막는다 (onSeedClick의 wasDragging 체크와 동일)
    const onSeedHover = vi.fn();
    const { container } = render(
      <TrendMap seeds={[makeSeed({ id: 1 })]} onSeedHover={onSeedHover} />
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
    fireEvent.mouseEnter(block);

    expect(onSeedHover).not.toHaveBeenCalled();
  });

  it('selectedSeedId와 일치하는 블록은 aria-current가 true다', () => {
    render(
      <TrendMap
        seeds={[makeSeed({ id: 1 }), makeSeed({ id: 2 })]}
        selectedSeedId={1}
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
      <TrendMap seeds={[makeSeed({ id: 1 })]} onEmptyClick={onEmptyClick} />
    );

    fireEvent.click(container.firstChild as HTMLElement);

    expect(onEmptyClick).toHaveBeenCalledTimes(1);
  });

  it('캔버스를 드래그(팬)한 직후 발생하는 클릭은 onEmptyClick을 호출하지 않는다', () => {
    // 회귀 테스트: 패널을 열어둔 채 캔버스를 둘러보다 손을 떼는 순간 상세 패널이 닫히는 버그 방지
    const onEmptyClick = vi.fn();
    const { container } = render(
      <TrendMap seeds={[makeSeed({ id: 1 })]} onEmptyClick={onEmptyClick} />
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
      <TrendMap seeds={[makeSeed({ id: 1 })]} onSeedClick={onSeedClick} />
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
          makeSeed({ id: 1, title: '체크블록' }),
          makeSeed({ id: 2, title: '숨김블록' }),
        ]}
        checkedIds={new Set([1])}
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
      <TrendMap seeds={[makeSeed({ id: 1 })]} centerOnClick={false} />
    );
    const canvasInner =
      container.querySelector<HTMLElement>('.origin-top-left')!;
    const before = canvasInner.style.transform;

    await user.click(screen.getByRole('button'));

    expect(canvasInner.style.transform).toBe(before);
  });
});
